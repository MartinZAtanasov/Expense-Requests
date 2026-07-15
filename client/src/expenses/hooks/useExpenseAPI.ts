import { Expense, ExpenseValues } from "../types";
import { API_BASE_PATH } from "../../shared/constants";
import { useParams } from "react-router";
import { useUsersContext } from "../../users/hooks/useUsersContext";
import { usePostFetchAPI } from "../../shared/usePostFetchAPI";
import { useGetFetchAPI } from "../../shared/useGetFetchAPI";

export const useExpenseAPI = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useUsersContext();

  const { data: expense, loading: loadingExpense } = useGetFetchAPI<Expense>({
    url: `${API_BASE_PATH}/expenses/${id}`,
    skip: !id,
    userId: user?.id,
  });

  const { execute: executeCreateExpense } = usePostFetchAPI<Expense>({
    url: `${usePostFetchAPI}/expenses`,
    userId: user?.id,
  });

  const { execute: executeUpdateExpense } = usePostFetchAPI<Expense>({
    url: `${API_BASE_PATH}/expenses/${id}`,
    userId: user?.id,
  });

  const createExpense = (expenseValues: ExpenseValues) =>
    executeCreateExpense(expenseValues);

  const updateExpense = (expenseValues: ExpenseValues) =>
    executeUpdateExpense(expenseValues);

  return { expense, loadingExpense, createExpense, updateExpense };
};
