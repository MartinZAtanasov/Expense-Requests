import { ApproverError } from "../shared/middleware/globalErrorHandler.middleware";
import { usersRepository } from "../users/users.repository";
import {
  ApprovalStrategy,
  FinanceApprovalStrategy,
  ManagerApprovalStrategy,
} from "./approver.strategy";
import { Expense } from "./expenses.model";

export class ApproverService {
  private approvalChain: ApprovalStrategy[] = [];

  constructor() {
    this.approvalChain = [
      new ManagerApprovalStrategy(usersRepository),
      new FinanceApprovalStrategy(usersRepository),
    ];
  }

  findApprover(expense: Expense): string {
    for (const [index, strategy] of this.approvalChain.entries()) {
      if (!strategy.canHandle(expense)) continue;

      const { approverId, error } = strategy.getApprover(expense);

      if (error) {
        const isLastStrategy = index === this.approvalChain.length - 1;
        if (isLastStrategy) throw new ApproverError(error);
        continue;
      }

      if (approverId) return approverId;
    }

    throw new ApproverError("No approver found");
  }
}

export const approverService = new ApproverService();
