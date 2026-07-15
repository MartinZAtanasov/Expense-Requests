import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import { Expense } from "../types";

export interface Props {
  expense: Expense;
}

export const ExpenseEventHistoryTable = ({ expense }: Props) => {
  return (
    <TableContainer component={Paper}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell sx={{ fontWeight: "bold" }}>At</TableCell>

            <TableCell sx={{ fontWeight: "bold" }} align="right">
              Type
            </TableCell>
            <TableCell sx={{ fontWeight: "bold" }} align="right">
              By
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {expense.events.map((event) => (
            <TableRow
              hover
              key={event.at}
              sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {new Date(event.at).toLocaleDateString()}
              </TableCell>

              <TableCell align="right">{event.type}</TableCell>

              <TableCell align="right">{event.actorId}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};
