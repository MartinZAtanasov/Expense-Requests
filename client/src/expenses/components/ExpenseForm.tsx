import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
  FormHelperText,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { FieldErrors, SubmitHandler, useForm } from "react-hook-form";
import { ExpenseValues } from "../types";
import { CLIENTS, EXPENSE_TYPES, HIGH_AMOUNT_THRESHOLD } from "../constants";

interface Props {
  onSubmit: SubmitHandler<ExpenseValues>;
  initialValues?: ExpenseValues;
  errors?: FieldErrors<ExpenseValues>;
}

export const ExpenseForm = ({ onSubmit, initialValues, errors }: Props) => {
  const { register, handleSubmit, watch, formState } = useForm<ExpenseValues>({
    shouldUnregister: true,
    defaultValues: initialValues,
    errors,
    reValidateMode: "onSubmit",
  });

  const { expenseType = "", billable, amountCents = 0 } = watch();

  return (
    <Box
      component={"form"}
      onSubmit={handleSubmit(onSubmit)}
      sx={{ display: "flex", flexDirection: "column", gap: 4 }}
    >
      <FormControl fullWidth error={!!formState.errors.expenseType}>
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
        {formState.errors.expenseType && (
          <FormHelperText>
            {formState.errors.expenseType.message}
          </FormHelperText>
        )}
      </FormControl>

      <TextField
        label="Amount cents"
        type="number"
        error={!!formState.errors.amountCents}
        helperText={formState.errors.amountCents?.message}
        slotProps={{
          input: {
            startAdornment: <InputAdornment position="start">$</InputAdornment>,
          },
        }}
        {...register("amountCents", { valueAsNumber: true })}
      />

      <TextField
        label="Description"
        multiline
        maxRows={4}
        error={!!formState.errors.description}
        helperText={formState.errors.description?.message}
        {...register("description")}
      />

      <FormControlLabel
        control={<Checkbox {...register("billable")} checked={billable} />}
        label="Billable to client"
      />

      <Divider>Additional details</Divider>

      {billable && (
        <FormControl fullWidth error={!!formState.errors.client}>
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
          {formState.errors.client && (
            <FormHelperText>{formState.errors.client.message}</FormHelperText>
          )}
        </FormControl>
      )}
      {amountCents >= HIGH_AMOUNT_THRESHOLD && (
        <TextField
          label="Additional justification"
          multiline
          maxRows={4}
          error={!!formState.errors.additionalJustification}
          helperText={formState.errors.additionalJustification?.message}
          {...register("additionalJustification")}
        />
      )}
      {expenseType === "Other" && (
        <TextField
          label="Other reason"
          multiline
          maxRows={4}
          error={!!formState.errors.otherReason}
          helperText={formState.errors.otherReason?.message}
          {...register("otherReason")}
        />
      )}
      <Button type="submit">{initialValues ? "Update" : "Create"}</Button>
    </Box>
  );
};
