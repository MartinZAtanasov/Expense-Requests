import { Card, CardContent, Typography } from "@mui/material";
import { ExpenseForm } from "../components/ExpenseForm";
import { useExpenseAPI } from "../hooks/useExpenseAPI";
import { useNavigate } from "react-router";

export const CreateExpensePage = () => {
  const { createExpense } = useExpenseAPI();
  const navigate = useNavigate();

  return (
    <Card>
      <CardContent>
        <Typography
          sx={{ mb: 5, display: "inline-block", mx: "auto" }}
          variant="overline"
        >
          Create expense
        </Typography>

        <ExpenseForm
          onSubmit={(values) =>
            createExpense(values).then(() => navigate("/expenses"))
          }
        />
      </CardContent>
    </Card>
  );
};
