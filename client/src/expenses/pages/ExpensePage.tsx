import { Box, CircularProgress } from "@mui/material";
import { useExpenseAPI } from "../hooks/useExpenseAPI";

export const ExpensePage = () => {
  const { expense, loading } = useExpenseAPI();

  if (loading) return <CircularProgress />;

  return <Box>Expense {expense?.id}</Box>;
};
