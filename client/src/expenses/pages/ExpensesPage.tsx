import { Box, CircularProgress, Typography } from "@mui/material";
import { useExpensesAPI } from "../hooks/useExpensesAPI";
import { ExpensesTable } from "../components/ExpensesTable";

export const ExpensesPage = () => {
  const { expenses: requesterExpenses, loading: loadingRequesterExpenses } =
    useExpensesAPI({ filter: "requester" });

  const { expenses: approverExpenses, loading: loadingApproverExpenses } =
    useExpensesAPI({ filter: "approver" });

  if (loadingRequesterExpenses || loadingApproverExpenses)
    return <CircularProgress />;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <Box>
        <Typography>Expenses Requests</Typography>
        <ExpensesTable expenses={requesterExpenses} />
      </Box>

      <Box>
        <Typography>Expenses Approves</Typography>
        <ExpensesTable expenses={approverExpenses} />
      </Box>
    </Box>
  );
};
