import express from "express";
import { expensesRepository } from "./expenses.repository";

const router = express.Router();

router.get("/", async (req, res) => {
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

export const expensesRouter = router;
