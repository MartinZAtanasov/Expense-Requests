import { INITIAL_EXPENSES } from "./data";
import { Expense } from "./expenses.types";

class ExpensesRepository {
  private expenses: Expense[] = [];

  constructor() {
    this.expenses = INITIAL_EXPENSES;
  }

  public getRequestedExpenses({ userId }: { userId: string }) {
    return this.expenses.filter(({ requesterId }) => requesterId === userId);
  }

  public getExpensesToApprove({ userId }: { userId: string }) {
    return this.expenses.filter((expense) =>
      expense.events.some((event) => event.approverId === userId),
    );
  }

  public getExpense({ id }: { id: string }) {
    return this.expenses.find((expense) => expense.id === id);
  }
}

export const expensesRepository = new ExpensesRepository();
