interface ExpenseEvent {
  type: "created" | "submitted" | "approved" | "rejected" | "updated";
  at: string;
  actorId: string;
  approverId?: string;
}

export interface ExpenseValues {
  expenseType: "Travel" | "Meal" | "Software" | "Office" | "Other";
  amountCents: number;
  description: string;
  billable: boolean;
  client?: string;
  additionalJustification?: string;
  otherReason?: string;
}

export interface Expense {
  id: string;
  requesterId: string;
  values: ExpenseValues;
  events: ExpenseEvent[];
}

export interface UseExpensesAPIProps {
  filter: "requester" | "approver";
}
