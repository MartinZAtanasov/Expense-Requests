import { ExpenseValues } from "./types";

export const EXPENSE_TYPES: ExpenseValues["expenseType"][] = [
  "Travel",
  "Meal",
  "Software",
  "Office",
  "Other",
] as const;

export const HIGH_AMOUNT_THRESHOLD = 100000 as const;

export const CLIENTS = [
  "Acme",
  "Globex",
  "Initech",
  "Hooli",
  "Stark Industries",
] as const;
