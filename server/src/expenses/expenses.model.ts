import z from "zod";
import { HIGH_AMOUNT_THRESHOLD } from "./constants";

export const expenseValuesBaseSchema = z.object({
  expenseType: z.preprocess(
    (value) => value || undefined,
    z.enum(["Travel", "Meal", "Software", "Office", "Other"]).optional(),
  ),
  amountCents: z.preprocess(
    (value) => (value === null ? undefined : value),
    z.number().int().min(0, "Cannot be negative").optional(),
  ),
  description: z.preprocess(
    (value) => value || undefined,
    z.string().optional(),
  ),
  billable: z.boolean().optional(),
  client: z.string().optional(),
  additionalJustification: z.string().optional(),
  otherReason: z.string().optional(),
});

export const expenseValuesSubmitSchema = expenseValuesBaseSchema
  .required({ expenseType: true, amountCents: true, description: true })
  .superRefine((data, ctx) => {
    if (data.billable && !data.client) {
      ctx.addIssue({
        code: "custom",
        path: ["client"],
        message: "Client is required when billable is checked",
      });
    }

    if (data.expenseType === "Other" && !data.otherReason) {
      ctx.addIssue({
        code: "custom",
        path: ["otherReason"],
        message: "Other reason required for 'Other' expense type",
      });
    }

    if (
      data.amountCents &&
      data.amountCents >= HIGH_AMOUNT_THRESHOLD &&
      !data.additionalJustification
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["additionalJustification"],
        message: "Additional justification required for amounts $1,000 or more",
      });
    }
  });

interface ExpenseEvent {
  type: "created" | "updated" | "submitted" | "approved" | "rejected";
  at: string;
  actorId: string;
  approverId?: string;
}

export interface Expense {
  id: string;
  requesterId: string;
  values: z.infer<typeof expenseValuesBaseSchema>;
  events: ExpenseEvent[];
}
