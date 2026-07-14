import { Card, CardContent, CircularProgress, Typography } from "@mui/material";
import { useExpenseAPI } from "../hooks/useExpenseAPI";
import { ExpenseForm } from "../components/ExpenseForm";

export const ExpensePage = () => {
  const { expense, loading, updateExpense } = useExpenseAPI();

  if (loading) return <CircularProgress />;

  return (
    <Card>
      <CardContent>
        <Typography
          sx={{ mb: 5, display: "inline-block", mx: "auto" }}
          variant="overline"
        >
          Update expense
        </Typography>

        <ExpenseForm
          initialValues={expense?.values}
          onSubmit={(values) => updateExpense(values)}
        />
      </CardContent>
    </Card>
  );
};
