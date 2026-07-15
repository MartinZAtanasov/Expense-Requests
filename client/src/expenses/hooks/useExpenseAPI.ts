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

  const {
    data: expense,
    loading: loadingExpense,
    refetch: refetchExpense,
  } = useGetFetchAPI<Expense>({
    url: `${API_BASE_PATH}/expenses/${id}`,
    skip: !id,
    userId: user?.id,
  });

  const {
    execute: executeCreateExpense,
    error: errorCreateExpense,
    loading: loadingCreateExpense,
  } = usePostFetchAPI<Expense>({
    url: `${API_BASE_PATH}/expenses`,
    userId: user?.id,
  });

  const { execute: executeUpdateExpense, error: errorUpdateExpense } =
    usePostFetchAPI<Expense>({
      url: `${API_BASE_PATH}/expenses/${id}`,
      userId: user?.id,
    });

  const {
    execute: executeSubmitExpense,
    error: errorSubmitExpense,
    loading: loadingSubmitExpense,
    clearErrors: clearErrorsSubmitExpense,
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
    executeCreateExpense(expenseValues, ({ id }) =>
      navigate(`/expenses/${id}`),
    );

  const updateExpense = (expenseValues: ExpenseValues) =>
    executeUpdateExpense(expenseValues, () => {
      clearErrorsSubmitExpense();
      refetchExpense();
    });

  const submitExpense = () => executeSubmitExpense(undefined, refetchExpense);

  const finalizeExpense = (type: "approved" | "rejected") =>
    executeFinalizeExpense({ type }, refetchExpense);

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
    errorCreateExpense,
    loadingCreateExpense,
    errorUpdateExpense,
  };
};
