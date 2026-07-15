import express from "express";
import { usersRepository } from "./users.repository";

const router = express.Router();

router.get("/", (_, res) => {
  const users = usersRepository.getAll();
  return res.json(users);
});

export const usersRouter = router;
