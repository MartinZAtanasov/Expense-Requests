import {
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  FormHelperText,
  Typography,
} from "@mui/material";
import { useExpenseAPI } from "../hooks/useExpenseAPI";
import { ExpenseForm } from "../components/ExpenseForm";
import { ExpenseEventHistoryTable } from "../components/ExpenseEventHistory";
import { getExpenseFormStatus, getFormErrors } from "../helpers";
import { useUserContext } from "../../users/hooks/useUserContext";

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
    errorUpdateExpense,
  } = useExpenseAPI();

  const { user } = useUserContext();

  if (loadingExpense) return <CircularProgress />;
  if (!expense) return <Typography>No expense found</Typography>;

  const { disabled, renderFinalized, renderSubmit } = getExpenseFormStatus(
    expense,
    user?.id || "",
  );

  const disabledState =
    disabled || loadingSubmitExpense || loadingFinalizeExpense;

  const formErrors = getFormErrors(errorUpdateExpense || errorSubmitExpense);

  const generalSubmitError =
    typeof errorSubmitExpense?.details === "string"
      ? errorSubmitExpense?.details
      : undefined;

  return (
    <Box sx={{ display: "flex", gap: 10 }}>
      <Box>
        <Typography>Expense Events</Typography>
        <ExpenseEventHistoryTable expense={expense} />
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 10 }}>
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
                  errors={formErrors}
                />

                {errorUpdateExpense && (
                  <FormHelperText error color="error">
                    {errorUpdateExpense.message}
                  </FormHelperText>
                )}
              </CardContent>
            </Card>
          </Box>

          {renderSubmit && (
            <Box sx={{ mt: 4 }}>
              <Button
                disabled={Boolean(errorSubmitExpense)}
                variant="contained"
                onClick={() => submitExpense()}
              >
                SUBMIT
              </Button>
              {generalSubmitError && (
                <FormHelperText error color="error">
                  {generalSubmitError}
                </FormHelperText>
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
              <FormHelperText error color="error">
                {errorFinalizeExpense.message}
              </FormHelperText>
            )}
          </Box>
        )}
      </Box>
    </Box>
  );
};
