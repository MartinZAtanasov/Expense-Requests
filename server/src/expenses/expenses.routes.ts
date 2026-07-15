import express from "express";
import { getValidUserIdFromRequest } from "../shared/helpers/request";
import { expenseService } from "./expenses.service";

const router = express.Router();

router.get("/", async (req, res) => {
  const userId = getValidUserIdFromRequest(req);
  const { filter } = req.query as { filter?: "requester" | "approver" };
  const expenses = expenseService.getExpenses(userId, filter);
  return res.json(expenses);
});

router.get("/:id", (req, res) => {
  const userId = getValidUserIdFromRequest(req);
  const id = req.params.id;
  const expense = expenseService.getExpense(id, userId);
  return res.json(expense);
});

router.post("/", (req, res) => {
  const userId = getValidUserIdFromRequest(req);
  const newExpense = expenseService.createExpense(req.body, userId);
  return res.json(newExpense);
});

router.post("/:id", (req, res) => {
  const userId = getValidUserIdFromRequest(req);
  const id = req.params.id;
  const expense = expenseService.updateExpense(id, req.body, userId);
  return res.json(expense);
});

router.post("/:id/submit", (req, res) => {
  const userId = getValidUserIdFromRequest(req);
  const id = req.params.id;
  const expense = expenseService.submitExpense(id, userId);
  return res.json(expense);
});

router.post("/:id/finalize", (req, res) => {
  const userId = getValidUserIdFromRequest(req);
  const id = req.params.id;
  const expense = expenseService.finalizeExpense(id, req.body, userId);
  return res.json(expense);
});

export const expensesRouter = router;
