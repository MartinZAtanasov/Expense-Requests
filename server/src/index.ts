import express from "express";
import { usersRouter } from "./users/users.routes";
import { expensesRouter } from "./expenses/expenses.routes";
import cors from "cors";
import { globalErrorHandler } from "./shared/middleware/globalErrorHandler.middleware";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.use("/api/users", usersRouter);
app.use("/api/expenses", expensesRouter);

app.use(globalErrorHandler);

app.listen(PORT, () =>
  console.log(`Server is running on http://localhost:${PORT}`),
);
