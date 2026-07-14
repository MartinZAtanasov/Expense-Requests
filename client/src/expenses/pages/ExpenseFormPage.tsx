import { Card, CardContent, Typography } from "@mui/material";
import { ExpenseForm } from "../components/ExpenseForm";

export const CreateExpensePage = () => {
  return (
    <Card>
      <CardContent>
        <Typography
          sx={{ mb: 5, display: "inline-block", mx: "auto" }}
          variant="overline"
        >
          Create expense
        </Typography>

        <ExpenseForm />
      </CardContent>
    </Card>
  );
};
