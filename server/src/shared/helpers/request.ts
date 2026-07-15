import { Request } from "express";
import { AuthenticationError } from "../middleware/globalErrorHandler.middleware";

const USER_ID_HEADER = "x-user-id" as const;

export const getValidUserIdFromRequest = (req: Request) => {
  const userId = req.headers[USER_ID_HEADER];

  if (!userId || typeof userId !== "string") {
    throw new AuthenticationError();
  }

  return userId;
};
