import { Expense } from "./types";

export const getExpenseFormStatus = (expense: Expense) => {
  const isSubmitted = expense.events.some(
    (event) => event.type === "submitted",
  );

  const isFinialized = expense.events.some(
    (event) => event.type === "approved" || event.type === "rejected",
  );

  const disabled = isSubmitted || isFinialized;

  const renderSubmit = !isFinialized && !isSubmitted;

  const renderFinalized = isSubmitted && !isFinialized;

  return { renderSubmit, disabled, renderFinalized };
};
