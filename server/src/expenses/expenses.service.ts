import { expensesRepository } from "./expenses.repository";
import {
  validateBaseExpenseValues,
  validateExpenseApprover,
  validateExpenseValuesForSubmit,
  validateFinalizeExpenseType,
  validateIfUserAllowedToUpdateExpense,
  validateIfExpenseAlreadyFinalized,
  validateIfExpenseAlreadyProcessed,
  validateIfCanGetExpense,
  validateIfExpenseNotSubmitted,
} from "./expenses.validation";
import { approverService } from "./approver.service";

export const expenseService = {
  getExpenses(userId: string, filter?: "requester" | "approver") {
    if (filter === "requester") {
      return expensesRepository.getRequestedExpenses({ userId });
    }

    if (filter === "approver") {
      return expensesRepository.getExpensesToApprove({ userId });
    }

    const allExpenses = [
      ...expensesRepository.getRequestedExpenses({ userId }),
      ...expensesRepository.getExpensesToApprove({ userId }),
    ];

    return allExpenses;
  },

  getExpense(id: string, userId: string) {
    const expense = expensesRepository.getExpense({ id });
    validateIfCanGetExpense(expense, userId);
    return expense;
  },

  createExpense(body: unknown, userId: string) {
    const expenseValues = validateBaseExpenseValues(body);
    const newExpense = expensesRepository.createExpense({
      expenseValues,
      userId,
    });

    return newExpense;
  },

  updateExpense(id: string, body: unknown, userId: string) {
    const expense = expensesRepository.getExpense({ id });
    validateIfUserAllowedToUpdateExpense(expense, userId);
    validateIfExpenseAlreadyProcessed(expense);

    const expenseValues = validateBaseExpenseValues(body);

    const updatedExpense = expensesRepository.updateExpense({
      id,
      expenseValues,
      userId,
    });

    return updatedExpense;
  },

  submitExpense(id: string, userId: string) {
    const expense = expensesRepository.getExpense({
      id,
    });

    validateIfUserAllowedToUpdateExpense(expense, userId);
    validateIfExpenseAlreadyProcessed(expense);

    const expenseValues = validateExpenseValuesForSubmit(expense.values);
    const approverId = approverService.findApprover(expense);
    expensesRepository.submitExpense({ id, approverId, expenseValues });

    return expense;
  },

  finalizeExpense(id: string, body: unknown, userId: string) {
    const { type } = validateFinalizeExpenseType(body);

    const expense = expensesRepository.getExpense({
      id,
    });

    validateIfExpenseNotSubmitted(expense);
    validateExpenseApprover(expense, userId);
    validateIfExpenseAlreadyFinalized(expense);

    const finalizedExpense = expensesRepository.finalizeExpense({
      id,
      approverId: userId,
      type,
    });

    return finalizedExpense;
  },
};
