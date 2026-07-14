import { Card, CardContent, CircularProgress, Typography } from "@mui/material";
import { useExpenseAPI } from "../hooks/useExpenseAPI";
import { ExpenseForm } from "../components/ExpenseForm";
import { useNavigate } from "react-router";

export const ExpensePage = () => {
  const { expense, loadingExpense, updateExpense } = useExpenseAPI();
  const navigate = useNavigate();

  if (loadingExpense) return <CircularProgress />;
  if (!expense) return <Typography>No expense found</Typography>;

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
          onSubmit={(values) =>
            updateExpense(values).then(() => navigate("/expenses"))
          }
        />
      </CardContent>
    </Card>
  );
};
