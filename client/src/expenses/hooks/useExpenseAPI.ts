import { Expense, ExpenseValues } from "../types";
import { API_BASE_PATH } from "../../shared/constants";
import { useParams } from "react-router";
import { useUsersContext } from "../../users/hooks/useUsersContext";
import { useFetchAPI } from "../../shared/useFetchAPI";

export const useExpenseAPI = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useUsersContext();

  const { data: expense, loading: loadingExpense } = useFetchAPI<Expense>({
    url: `${API_BASE_PATH}/expenses/${id}`,
    skip: !id,
    userId: user?.id,
  });

  const { execute: executeCreateExpense } = useFetchAPI<Expense>({
    url: `${API_BASE_PATH}/expenses`,
    userId: user?.id,
    method: "POST",
    skip: true,
  });

  const { execute: executeUpdateExpense } = useFetchAPI<Expense>({
    url: `${API_BASE_PATH}/expenses/${id}`,
    userId: user?.id,
    method: "POST",
    skip: true,
  });

  const createExpense = (expenseValues: ExpenseValues) =>
    executeCreateExpense(JSON.stringify(expenseValues));

  const updateExpense = (expenseValues: ExpenseValues) =>
    executeUpdateExpense(JSON.stringify(expenseValues));

  return { expense, loadingExpense, createExpense, updateExpense };
};
