import { INITIAL_EXPENSES } from "./data";
import { Expense } from "./expenses.types";

class ExpensesRepository {
  private expenses: Expense[] = [];

  constructor() {
    this.expenses = INITIAL_EXPENSES;
  }

  public getUserExpenses({ userId }: { userId: string }) {
    return this.expenses.filter(({ requesterId }) => requesterId === userId);
  }
}

export const expensesRepository = new ExpensesRepository();
