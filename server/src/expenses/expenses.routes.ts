import express from "express";
import { expensesRepository } from "./expenses.repository";
import { getValidUserIdFromRequest } from "../shared/helpers/request";
import {
  validateBaseExpenseValues,
  validateExpenseApprover,
  validateExpenseValuesForSubmit,
  validateFinalizeExpenseType,
  validateIfExpenseAlreadyFinalized,
  validateIfExpenseAlreadyProcessed,
} from "./expenses.validation";
import {
  NotFoundError,
  ValidationError,
} from "../shared/middleware/globalErrorHandler.middleware";
import { approverService } from "./approver.service";

const router = express.Router();

router.get("/", async (req, res) => {
  const userId = getValidUserIdFromRequest(req);

  const { filter } = req.query as { filter?: "requester" | "approver" };

  if (filter === "requester") {
    return res.json(expensesRepository.getRequestedExpenses({ userId }));
  }

  if (filter === "approver") {
    return res.json(expensesRepository.getExpensesToApprove({ userId }));
  }

  const allExpenses = [
    ...expensesRepository.getRequestedExpenses({ userId }),
    ...expensesRepository.getExpensesToApprove({ userId }),
  ];

  return res.json(allExpenses);
});

router.get("/:id", (req, res) => {
  const id = req.params.id;
  const expense = expensesRepository.getExpense({ id });

  if (!expense) throw new NotFoundError();

  return res.json(expense);
});

router.post("/", (req, res) => {
  const userId = getValidUserIdFromRequest(req);
  const expenseValues = validateBaseExpenseValues(req.body);
  const newExpense = expensesRepository.createExpense({
    expenseValues,
    userId,
  });

  return res.json(newExpense);
});

router.post("/:id", (req, res) => {
  const userId = getValidUserIdFromRequest(req);
  const id = req.params.id;
  const expenseValues = validateBaseExpenseValues(req.body);
  const expense = expensesRepository.updateExpense({
    id,
    expenseValues,
    userId,
  });

  if (!expense) throw new NotFoundError();

  return res.json(expense);
});

router.post("/:id/submit", (req, res) => {
  const userId = getValidUserIdFromRequest(req);
  const id = req.params.id;

  const expense = expensesRepository.getExpense({
    id,
  });

  if (!expense) throw new NotFoundError();

  validateIfExpenseAlreadyProcessed(expense);

  if (userId !== expense.requesterId) {
    throw new ValidationError("Only requester can submit expense");
  }

  const expenseValues = validateExpenseValuesForSubmit(expense.values);

  const approverId = approverService.findApprover(expense);

  expensesRepository.submitExpense({ id, approverId, expenseValues });

  return res.json(expense);
});

router.post("/:id/finalize", (req, res) => {
  const userId = getValidUserIdFromRequest(req);
  const id = req.params.id;

  const { type } = validateFinalizeExpenseType(req.body);

  const expense = expensesRepository.getExpense({
    id,
  });

  if (!expense) throw new NotFoundError();

  validateIfExpenseAlreadyFinalized(expense);
  validateExpenseApprover(expense, userId);

  const finalizedExpense = expensesRepository.finalizeExpense({
    id,
    approverId: userId,
    type,
  });

  return res.json(finalizedExpense);
});

export const expensesRouter = router;
