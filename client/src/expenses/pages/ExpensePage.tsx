import { Box } from "@mui/material";
import { useParams } from "react-router";

export const ExpensePage = () => {
  const { id } = useParams<{ id: string }>();

  return <Box>Expense {id}</Box>;
};
