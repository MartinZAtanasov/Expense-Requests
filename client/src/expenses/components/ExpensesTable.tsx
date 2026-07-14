import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { formatMoney } from "../../shared/money";
import { Expense } from "../types";
import { useNavigate } from "react-router";

interface Props {
  expenses: Expense[];
}

export const ExpensesTable = ({ expenses }: Props) => {
  const navigate = useNavigate();

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} size="small">
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: "bold" }}>ID</TableCell>

            <TableCell sx={{ fontWeight: "bold" }} align="right">
              Amount
            </TableCell>
            <TableCell sx={{ fontWeight: "bold" }} align="right">
              Type
            </TableCell>

            <TableCell sx={{ fontWeight: "bold" }} align="right">
              Status
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {expenses.map((expense) => (
            <TableRow
              hover
              key={expense.id}
              sx={{
                "&:last-child td, &:last-child th": { border: 0 },
                cursor: "pointer",
              }}
              onClick={() => navigate("/expenses/" + expense.id)}
            >
              <TableCell component="th" scope="row">
                {expense.id}
              </TableCell>

              <TableCell align="right">
                {formatMoney(expense.values.amountCents)}
              </TableCell>
              <TableCell align="right">{expense.values.expenseType}</TableCell>
              <TableCell align="right">
                {expense.events[expense.events.length - 1].type}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
