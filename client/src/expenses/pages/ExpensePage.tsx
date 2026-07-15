import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Typography,
} from "@mui/material";
import { useExpenseAPI } from "../hooks/useExpenseAPI";
import { ExpenseForm } from "../components/ExpenseForm";
import { ExpenseEventHistoryTable } from "../components/ExpenseEventHistory";
import { getExpenseFormStatus } from "../helpers";

export const ExpensePage = () => {
  const {
    expense,
    loadingExpense,
    updateExpense,
    submitExpense,
    errorSubmitExpense,
    loadingSubmitExpense,
    finalizeExpense,
    errorFinalizeExpense,
    loadingFinalizeExpense,
  } = useExpenseAPI();

  if (loadingExpense) return <CircularProgress />;
  if (!expense) return <Typography>No expense found</Typography>;

  const { disabled, renderFinalized, renderSubmit } =
    getExpenseFormStatus(expense);

  const disabledState =
    disabled || loadingSubmitExpense || loadingFinalizeExpense;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <Box>
        <Typography>Expense Events</Typography>
        <ExpenseEventHistoryTable expense={expense} />
      </Box>

      <Box
        sx={{
          pointerEvents: disabledState ? "none" : "auto",
          opacity: disabledState ? 0.5 : 1,
        }}
      >
        <Box>
          <Typography>Expense Details</Typography>
          <Card>
            <CardContent>
              <ExpenseForm
                initialValues={expense?.values}
                onSubmit={(values) => updateExpense(values)}
              />
            </CardContent>
          </Card>
        </Box>

        {renderSubmit && (
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 4 }}>
            <Button variant="contained" onClick={() => submitExpense()}>
              SUBMIT
            </Button>

            {errorSubmitExpense && (
              <Typography color="error" variant="body2">
                {errorSubmitExpense}
              </Typography>
            )}
          </Box>
        )}
      </Box>

      {renderFinalized && (
        <Box>
          <Box sx={{ display: "flex", justifyContent: "space-around" }}>
            <Button
              variant="contained"
              onClick={() => finalizeExpense("approved")}
              disabled={loadingFinalizeExpense}
            >
              Approve
            </Button>
            <Button
              variant="contained"
              color="error"
              onClick={() => finalizeExpense("rejected")}
              disabled={loadingFinalizeExpense}
            >
              Reject
            </Button>
          </Box>

          {errorFinalizeExpense && (
            <Typography color="error" variant="body2">
              {errorFinalizeExpense}
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );
};
