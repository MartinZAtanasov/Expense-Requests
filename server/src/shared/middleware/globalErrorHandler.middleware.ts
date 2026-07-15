import { NextFunction, Request, Response } from "express";

export interface ValidationIssue {
  path: string;
  message: string;
}
export class ValidationError extends Error {
  public details: ValidationIssue[] | string;

  constructor(details: ValidationIssue[] | string) {
    super(typeof details === "string" ? details : "Validation failed");
    this.name = "ValidationError";
    this.details = details;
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
    const validationErr = err as ValidationError;

    const details = Array.isArray(validationErr.details)
      ? validationErr.details
      : validationErr.details;

    return res.status(400).json({
      error: "Validation error",
      details,
    });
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
    return res.status(401).json({ error: "Authentication required" });
  }

  return res.status(500).json({ error: "Internal server error" });
};
