import express from "express";
import { expensesRepository } from "./expenses.repository";
import { Expense } from "./expenses.types";

const router = express.Router();

router.get("/", (req, res) => {
  try {
    const userId = req.headers["x-user-id"];

    if (!userId || typeof userId !== "string") {
      return res
        .status(400)
        .json({ error: "Bad Request", message: "User required" });
    }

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
  } catch (error) {
    return res.status(500).json({
      error: "Internal Server Error",
      message: "Failed to fetch expenses",
    });
  }
});

router.get("/:id", (req, res) => {
  try {
    const id = req.params.id;
    const expense = expensesRepository.getExpense({ id });
    return res.json(expense);
  } catch (error) {
    return res.status(500).json({
      error: "Internal Server Error",
      message: "Failed to fetch expense",
    });
  }
});

router.post("/", (req, res) => {
  try {
    const userId = req.headers["x-user-id"];

    if (!userId || typeof userId !== "string") {
      return res
        .status(400)
        .json({ error: "Bad Request", message: "User required" });
    }

    // TODO: Sanitize the input / strip unwanted properties
    const expenseValues: Expense["values"] = req.body;

    if (!expenseValues) {
      return res
        .status(400)
        .json({ error: "Bad Request", message: "Input required" });
    }

    const newExpense = expensesRepository.createExpense({
      expenseValues,
      userId,
    });

    return res.json(newExpense);
  } catch (error) {
    return res.status(500).json({
      error: "Internal Server Error",
      message: "Failed to create expense",
    });
  }
});

router.post("/:id", (req, res) => {
  try {
    const userId = req.headers["x-user-id"];

    if (!userId || typeof userId !== "string") {
      return res
        .status(400)
        .json({ error: "Bad Request", message: "User required" });
    }

    const id = req.params.id;

    // TODO: Sanitize the input / strip unwanted properties
    const expenseValues: Expense["values"] = req.body;
    if (!expenseValues) {
      return res
        .status(400)
        .json({ error: "Bad Request", message: "Input required" });
    }

    const expense = expensesRepository.updateExpense({
      id,
      expenseValues,
      userId,
    });

    if (!expense) {
      return res
        .status(400)
        .json({ error: "Bad Request", message: "Expense not found" });
    }

    return res.json(expense);
  } catch (error) {
    return res.status(500).json({
      error: "Internal Server Error",
      message: "Failed to fetch expense",
    });
  }
});

export const expensesRouter = router;
