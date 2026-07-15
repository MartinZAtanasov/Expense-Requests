import { usersRepository } from "../users/users.repository";
import { HIGH_AMOUNT_THRESHOLD } from "./constants";
import { Expense } from "./expenses.model";

type UsersRepository = typeof usersRepository;

type ApproverResponse = { approverId: string | null; error?: string };

export interface ApprovalStrategy {
  getApprover(expense: Expense): ApproverResponse;
  canHandle(expense: Expense): boolean;
}

export class ManagerApprovalStrategy implements ApprovalStrategy {
  constructor(private usersRepository: UsersRepository) {}

  canHandle(expense: Expense): boolean {
    return (expense.values.amountCents || 0) < HIGH_AMOUNT_THRESHOLD;
  }

  getApprover(expense: Expense): ApproverResponse {
    const requester = this.usersRepository.getUser(expense.requesterId);

    if (!requester?.managerId || requester.managerId === requester.id) {
      return { approverId: null };
    }

    return { approverId: requester.managerId };
  }
}

export class FinanceApprovalStrategy implements ApprovalStrategy {
  constructor(private usersRepository: UsersRepository) {}

  canHandle(expense: Expense): boolean {
    return (expense.values.amountCents || 0) >= HIGH_AMOUNT_THRESHOLD;
  }

  getApprover(expense: Expense): ApproverResponse {
    const requester = this.usersRepository.getUser(expense.requesterId);
    const financeUsers = this.usersRepository.getFinanceUsers();

    // If requester is the only finance user
    if (financeUsers.length === 1 && financeUsers[0].id === requester?.id) {
      return {
        approverId: null,
        error: "Finance user cant approve his own expense",
      };
    }

    const available = financeUsers.filter((user) => user.id !== requester?.id);

    return { approverId: available.length > 0 ? available[0].id : null };
  }
}
