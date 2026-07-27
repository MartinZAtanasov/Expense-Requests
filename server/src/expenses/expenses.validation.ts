import {
  ValidationError,
  ValidationIssue,
} from "../shared/middleware/globalErrorHandler.middleware";
import { HIGH_AMOUNT_THRESHOLD } from "./constants";
import {
  Expense,
  expenseValuesBaseSchema,
  expenseValuesSubmitSchema,
} from "./expenses.model";
import { z } from "zod";

const sanitizeExpenseValues = (
  values: Expense["values"],
): Expense["values"] => {
  const sanitizedValues = { ...values };

  if (values.amountCents && values.amountCents < HIGH_AMOUNT_THRESHOLD) {
    delete sanitizedValues.additionalJustification;
  }

  if (!values.billable) {
    delete sanitizedValues.client;
  }

  if (values.expenseType !== "Other") {
    delete sanitizedValues.otherReason;
  }

  return sanitizedValues;
};

export const validateBaseExpenseValues = (values: unknown) => {
  const { data, error, success } = expenseValuesBaseSchema.safeParse(values);

  if (!success && error) {
    const issues: ValidationIssue[] = error.issues.map((issue) => ({
      path: issue.path.join("."),
      message: issue.message,
    }));

    throw new ValidationError(issues);
  }

  return sanitizeExpenseValues(data);
};

export const validateExpenseValuesForSubmit = (values: Expense["values"]) => {
  const { data, error, success } = expenseValuesSubmitSchema.safeParse(values);

  if (!success && error) {
    const issues: ValidationIssue[] = error.issues.map((issue) => ({
      path: issue.path.join("."), // Turns ['address', 'street'] into "address.street"
      message: issue.message,
    }));

    throw new ValidationError(issues);
  }

  return sanitizeExpenseValues(data);
};

const PROCESSED_EXPENSE_STATUSES: Expense["events"][number]["type"][] = [
  "approved",
  "rejected",
  "submitted",
];

export const validateIfExpenseAlreadyProcessed = (expense: Expense) => {
  const event = expense.events.find(({ type }) =>
    PROCESSED_EXPENSE_STATUSES.includes(type),
  );

  if (event) throw new ValidationError(`Event already ${event.type}`);
};

const FINALIZED_EXPENSE_STATUSES: Expense["events"][number]["type"][] = [
  "approved",
  "rejected",
];

export const validateIfExpenseAlreadyFinalized = (expense: Expense) => {
  const event = expense.events.find(({ type }) =>
    FINALIZED_EXPENSE_STATUSES.includes(type),
  );

  if (event) throw new ValidationError(`Event already ${event.type}`);
};

export const validateIfExpenseNotSubmitted = (expense: Expense) => {
  const isSubmitted = expense.events.some(({ type }) => type === "submitted");
  if (!isSubmitted) throw new ValidationError("Expense not yet submitted");
};

export const validateExpenseApprover = (
  expense: Expense,
  approverId: string,
) => {
  const event = expense.events.find(({ type }) => type === "submitted");
  if (event?.approverId !== approverId) {
    throw new ValidationError("Not allowed to approve");
  }
};

const finalizeExpenseTypeSchema = z.object({
  type: z.enum(["rejected", "approved"]),
});

export type FinalizeType = z.infer<typeof finalizeExpenseTypeSchema>;

export const validateFinalizeExpenseType = (input: unknown) => {
  const { data, error, success } = finalizeExpenseTypeSchema.safeParse(input);

  if (!success && error) {
    const errorMessages = error.issues
      .map((issue) => `${issue.path} - ${issue.message}`)
      .join(" | ");

    throw new ValidationError(errorMessages);
  }

  return data;
};

export const validateIfUserAllowedToUpdateExpense = (
  expense: Expense,
  requesterId: string,
) => {
  if (expense.requesterId !== requesterId) {
    throw new ValidationError("Not allowed to update");
  }
};

export const validateIfCanGetExpense = (expense: Expense, userId: string) => {
  const canGetExpense = expense.events.find(
    ({ actorId, approverId }) => actorId === userId || approverId === userId,
  );

  if (!canGetExpense) throw new ValidationError("Cant get expense");
};
