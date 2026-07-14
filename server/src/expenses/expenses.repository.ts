import { INITIAL_EXPENSES } from "./data";
import { Expense } from "./expenses.types";

class ExpensesRepository {
  private expenses: Expense[] = [];

  constructor() {
    this.expenses = INITIAL_EXPENSES;
  }

  private generateId() {
    const latestId = this.expenses[this.expenses.length - 1].id;
    if (!latestId) return "REQ-001";
    const currentNumber = parseInt(latestId.split("-")[1], 10);
    const nextNumber = currentNumber + 1;
    const newId = `REQ-${String(nextNumber).padStart(3, "0")}`;
    return newId;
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

  public createExpense({
    expenseValues,
    userId,
  }: {
    expenseValues: Expense["values"];
    userId: string;
  }) {
    const newExpense: Expense = {
      events: [
        { actorId: userId, at: new Date().toISOString(), type: "created" },
      ],
      id: this.generateId(),
      requesterId: userId,
      values: expenseValues,
    };

    this.expenses.push(newExpense);
    return newExpense;
  }
}

export const expensesRepository = new ExpensesRepository();
