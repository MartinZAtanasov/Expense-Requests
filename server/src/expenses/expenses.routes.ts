import express from "express";
import { expensesRepository } from "./expenses.repository";

const router = express.Router();

router.get("/", (req, res) => {
  const userId = req.headers["x-user-id"];

  if (!userId || typeof userId !== "string") {
    return res
      .status(400)
      .json({ error: "Bad Request", message: "User required" });
  }

  const expenses = expensesRepository.getUserExpenses({ userId });
  return res.json(expenses);
});

export const expensesRouter = router;
