import { ValidationError } from "../shared/middleware/globalErrorHandler.middleware";
import { HIGH_AMOUNT_THRESHOLD } from "./constants";
import {
  Expense,
  expenseValuesBaseSchema,
  expenseValuesSubmitSchema,
} from "./expenses.model";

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
    const errorMessages = error.issues
      .map((issue) => `${issue.path} - ${issue.message}`)
      .join(" | ");

    throw new ValidationError(errorMessages);
  }

  return sanitizeExpenseValues(data);
};

export const validateExpenseValuesForSubmit = (values: Expense["values"]) => {
  const { data, error, success } = expenseValuesSubmitSchema.safeParse(values);

  if (!success && error) {
    const errorMessages = error.issues
      .map((issue) => `${issue.path} - ${issue.message}`)
      .join(" | ");

    throw new ValidationError(errorMessages);
  }

  return sanitizeExpenseValues(data);
};

const PROESSED_EXPENSE_STATUSES: Expense["events"][number]["type"][] = [
  "approved",
  "rejected",
  "submitted",
];

export const validateIfExpenseAlreadyProcessed = (expense: Expense) => {
  const event = expense.events.find(({ type }) =>
    PROESSED_EXPENSE_STATUSES.includes(type),
  );

  if (event) throw new ValidationError(`Event already ${event.type}`);
};
