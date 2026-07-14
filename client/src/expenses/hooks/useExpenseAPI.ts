import { useCallback, useEffect, useRef, useState } from "react";
import { Expense, ExpenseValues } from "../types";
import { API_BASE_PATH } from "../../shared/constants";
import { fetcherAPI } from "../../shared/fetcherAPI";
import { useParams } from "react-router";
import { useUsersContext } from "../../users/hooks/useUsersContext";

export const useExpenseAPI = () => {
  const { id } = useParams<{ id: string }>();

  const { user } = useUsersContext();

  const [expense, setExpense] = useState<Expense>();
  const [loading, setLoading] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchExpense = useCallback(async () => {
    if (!id) return;

    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    setLoading(true);

    try {
      const expense = await fetcherAPI<Expense>(
        `${API_BASE_PATH}/expenses/${id}`,
        { signal: abortController.signal },
      );

      setExpense(expense);
    } catch (err) {
      if (!(err instanceof Error)) {
        console.error("Something went wrong");
        return;
      }

      if (err.name === "AbortError") {
        return;
      }

      console.error("Error fetching expenses: ", err.message);
    } finally {
      setLoading(false);
      if (abortControllerRef.current === abortController) {
        abortControllerRef.current = null;
      }
    }
  }, [id]);

  useEffect(() => {
    fetchExpense();

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
    };
  }, [fetchExpense]);

  const createExpense = async (expenseValues: ExpenseValues) => {
    try {
      await fetcherAPI(`${API_BASE_PATH}/expenses`, {
        method: "POST",
        body: JSON.stringify(expenseValues),
        headers: {
          "x-user-id": user?.id || "",
          "Content-Type": "application/json",
        },
      });
    } catch (err) {
      console.error(
        "Error creating expense: ",
        err instanceof Error ? err.message : "Something went wrong",
      );
    }
  };

  const updateExpense = async (expenseValues: ExpenseValues) => {
    if (!id) return;

    try {
      await fetcherAPI(`${API_BASE_PATH}/expenses/${id}`, {
        method: "POST",
        body: JSON.stringify(expenseValues),
        headers: {
          "x-user-id": user?.id || "",
          "Content-Type": "application/json",
        },
      });
    } catch (err) {
      console.error(
        "Error updating expense: ",
        err instanceof Error ? err.message : "Something went wrong",
      );
    }
  };

  return { expense, loading, fetchExpense, createExpense, updateExpense };
};
