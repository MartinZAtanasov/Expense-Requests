import express from "express";
import { userRepository } from "./users.repository";

const router = express.Router();

router.get("/", (_, res) => {
  const users = userRepository.getAll();
  return res.json(users);
});

export const usersRouter = router;
