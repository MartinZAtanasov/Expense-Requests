import { Card, CardContent, Typography } from "@mui/material";
import { ExpenseForm } from "../components/ExpenseForm";
import { useExpenseAPI } from "../hooks/useExpenseAPI";
import { getFormErrors } from "../helpers";

export const CreateExpensePage = () => {
  const { createExpense, errorCreateExpense, loadingCreateExpense } =
    useExpenseAPI();

  const formErrors = getFormErrors(errorCreateExpense);

  return (
    <Card
      sx={{
        pointerEvents: loadingCreateExpense ? "none" : "auto",
        opacity: loadingCreateExpense ? 0.5 : 1,
      }}
    >
      <CardContent>
        <Typography
          sx={{ mb: 5, display: "inline-block", mx: "auto" }}
          variant="overline"
        >
          Create expense
        </Typography>

        <ExpenseForm
          onSubmit={(values) => createExpense(values)}
          errors={formErrors}
        />
      </CardContent>
    </Card>
  );
};
