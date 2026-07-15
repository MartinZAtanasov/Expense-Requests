import { NextFunction, Request, Response } from "express";

export class ValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

export class ApproverError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ApproverError";
  }
}

export class NotFoundError extends Error {
  constructor() {
    super();
    this.name = "NotFoundError";
  }
}

export class AuthenticationError extends Error {
  constructor() {
    super();
    this.name = "AuthenticationError";
  }
}

export const globalErrorHandler = (
  err:
    | Error
    | ValidationError
    | NotFoundError
    | ApproverError
    | AuthenticationError,
  _: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err.name === "ValidationError") {
    return res
      .status(400)
      .json({ error: "Validation error", details: err.message });
  }

  if (err.name === "ApproverError") {
    return res
      .status(400)
      .json({ error: "Approver error", details: err.message });
  }

  if (err.name === "NotFoundError") {
    return res.status(404).json({ error: "Resource not found" });
  }

  if (err.name === "AuthenticationError") {
    return res.status(404).json({ error: "Authentication required" });
  }

  return res.status(500).json({ error: "Internal server error" });
};
