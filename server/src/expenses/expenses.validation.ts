import { ValidationError } from "../shared/middleware/globalErrorHandler.middleware";
import { expenseValuesBaseSchema } from "./expenses.model";

export const validateBaseExpenseValues = (values: unknown) => {
  const { data, error, success } = expenseValuesBaseSchema.safeParse(values);

  if (!success && error) {
    const errorMessages = error.issues
      .map((issue) => `${issue.path} - ${issue.message}`)
      .join(" | ");

    throw new ValidationError(errorMessages);
  }

  return data;
};
