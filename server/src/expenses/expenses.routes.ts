import express from "express";
import { expensesRepository } from "./expenses.repository";
import { getUserIdFromRequest } from "../shared/helpers/request";
import { validateBaseExpenseValues } from "./expenses.validation";
import { NotFoundError } from "../shared/middleware/globalErrorHandler.middleware";

const router = express.Router();

router.get("/", async (req, res) => {
  const userId = getUserIdFromRequest(req);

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
  const userId = getUserIdFromRequest(req);
  const expenseValues = validateBaseExpenseValues(req.body);
  const newExpense = expensesRepository.createExpense({
    expenseValues,
    userId,
  });

  return res.json(newExpense);
});

router.post("/:id", (req, res) => {
  const userId = getUserIdFromRequest(req);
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

export const expensesRouter = router;
