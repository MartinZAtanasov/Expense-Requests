import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
  InputAdornment,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
} from "@mui/material";
import { SubmitHandler, useForm } from "react-hook-form";
import { ExpenseValues } from "../types";
import { CLIENTS, EXPENSE_TYPES, HIGH_AMOUNT_THRESHOLD } from "../constants";

interface Props {
  onSubmit: SubmitHandler<ExpenseValues>;
  initialValues?: ExpenseValues;
}

export const ExpenseForm = ({ onSubmit, initialValues }: Props) => {
  const { register, handleSubmit, watch } = useForm<ExpenseValues>({
    shouldUnregister: true,
    defaultValues: initialValues,
  });

  const { expenseType = "", billable, amountCents = 0 } = watch();

  return (
    <Box
      component={"form"}
      onSubmit={handleSubmit(onSubmit)}
      sx={{ display: "flex", flexDirection: "column", gap: 4 }}
    >
      <FormControl fullWidth>
        <InputLabel>Expense type</InputLabel>
        <Select
          label="Expense type"
          {...register("expenseType")}
          value={expenseType}
        >
          {EXPENSE_TYPES.map((expenseType) => (
            <MenuItem key={expenseType} value={expenseType}>
              {expenseType}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl>
        <InputLabel htmlFor={`amountCents`}>Amount cents</InputLabel>
        <OutlinedInput
          id={`amountCents`}
          startAdornment={<InputAdornment position="start">$</InputAdornment>}
          label="Amount cents"
          type="number"
          {...register("amountCents", { valueAsNumber: true })}
        />
      </FormControl>

      <TextField
        label="Description"
        multiline
        maxRows={4}
        {...register("description")}
      />

      <FormControlLabel
        control={<Checkbox {...register("billable")} />}
        label="Billable to client"
      />

      <Divider>Additional details</Divider>

      {billable && (
        <FormControl fullWidth>
          <InputLabel>Client</InputLabel>
          <Select
            value={watch("client") || ""}
            label="Client"
            {...register("client")}
          >
            {CLIENTS.map((client) => (
              <MenuItem key={client} value={client}>
                {client}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      )}

      {amountCents > HIGH_AMOUNT_THRESHOLD && (
        <TextField
          label="Additional justification"
          multiline
          maxRows={4}
          {...register("additionalJustification")}
        />
      )}

      {expenseType === "Other" && (
        <TextField
          label="Other reason"
          multiline
          maxRows={4}
          {...register("otherReason")}
        />
      )}

      <Button type="submit">{initialValues ? "Update" : "Create"}</Button>
    </Box>
  );
};
