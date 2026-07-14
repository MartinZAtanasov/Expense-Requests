import express from "express";
import { requestsRouter } from "./requests/requests.routes";
import { usersRouter } from "./users/users.routes";

const app = express();
const PORT = 3001;

app.use(express.json());

app.use("/api/users", usersRouter);
app.use("/api/requests", requestsRouter);

app.listen(PORT, () =>
  console.log(`Server is running on http://localhost:${PORT}`),
);
