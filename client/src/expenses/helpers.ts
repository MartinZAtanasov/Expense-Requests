import { ApiErrorDetails } from "../shared/usePostFetchAPI";
import { Expense } from "./types";

export const getExpenseFormStatus = (expense: Expense, userId: string) => {
  const submittedEvent = expense.events.find(
    (event) => event.type === "submitted",
  );

  const isFinialized = expense.events.some(
    (event) => event.type === "approved" || event.type === "rejected",
  );

  const disabled = submittedEvent || isFinialized;

  const renderSubmit = !isFinialized && !submittedEvent;

  const renderFinalized =
    submittedEvent && !isFinialized && submittedEvent.approverId === userId;

  return { renderSubmit, disabled, renderFinalized };
};

export const getFormErrors = (errorDetails: ApiErrorDetails | null) => {
  if (!errorDetails) return undefined;

  const errors: Record<string, { message: string; type: string }> = {};

  if (Array.isArray(errorDetails.details)) {
    errorDetails.details.forEach(({ path, message }) => {
      errors[path] = { message, type: "server" };
    });
  }

  return errors;
};
