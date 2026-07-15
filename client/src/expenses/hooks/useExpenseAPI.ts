import { Expense, ExpenseValues } from "../types";
import { API_BASE_PATH } from "../../shared/constants";
import { useNavigate, useParams } from "react-router";
import { useUsersContext } from "../../users/hooks/useUsersContext";
import { usePostFetchAPI } from "../../shared/usePostFetchAPI";
import { useGetFetchAPI } from "../../shared/useGetFetchAPI";

export const useExpenseAPI = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useUsersContext();
  const navigate = useNavigate();

  const navigateToExpenses = () => navigate("/expenses");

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

  const {
    execute: executeSubmitExpense,
    error: errorSubmitExpense,
    loading: loadingSubmitExpense,
  } = usePostFetchAPI<Expense>({
    url: `${API_BASE_PATH}/expenses/${id}/submit`,
    userId: user?.id,
  });

  const {
    execute: executeFinalizeExpense,
    error: errorFinalizeExpense,
    loading: loadingFinalizeExpense,
  } = usePostFetchAPI<Expense>({
    url: `${API_BASE_PATH}/expenses/${id}/finalize`,
    userId: user?.id,
  });

  const createExpense = (expenseValues: ExpenseValues) =>
    executeCreateExpense(expenseValues, navigateToExpenses);

  const updateExpense = (expenseValues: ExpenseValues) =>
    executeUpdateExpense(expenseValues, navigateToExpenses);

  const submitExpense = () =>
    executeSubmitExpense(undefined, navigateToExpenses);

  const finalizeExpense = (type: "approved" | "rejected") =>
    executeFinalizeExpense({ type }, navigateToExpenses);

  return {
    expense,
    loadingExpense,
    createExpense,
    updateExpense,
    errorSubmitExpense,
    submitExpense,
    loadingSubmitExpense,
    finalizeExpense,
    errorFinalizeExpense,
    loadingFinalizeExpense,
  };
};
