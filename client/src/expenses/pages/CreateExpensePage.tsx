import { Card, CardContent, Typography } from "@mui/material";
import { ExpenseForm } from "../components/ExpenseForm";
import { useExpenseAPI } from "../hooks/useExpenseAPI";

export const CreateExpensePage = () => {
  const { createExpense } = useExpenseAPI();

  return (
    <Card>
      <CardContent>
        <Typography
          sx={{ mb: 5, display: "inline-block", mx: "auto" }}
          variant="overline"
        >
          Create expense
        </Typography>

        <ExpenseForm onSubmit={(values) => createExpense(values)} />
      </CardContent>
    </Card>
  );
};
