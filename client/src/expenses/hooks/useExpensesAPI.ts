import { useCallback, useEffect, useRef, useState } from "react";
import { Expense, UseExpensesAPIProps } from "../types";
import { API_BASE_PATH } from "../../shared/constants";
import { fetcherAPI } from "../../shared/fetcherAPI";
import { useUsersContext } from "../../users/hooks/useUsersContext";

export const useExpensesAPI = ({ filter }: UseExpensesAPIProps) => {
  const { user } = useUsersContext();

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchExpenses = useCallback(async () => {
    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    setLoading(true);

    try {
      const url = new URL(`${API_BASE_PATH}/expenses`);
      url.searchParams.append("filter", filter);

      const expenses = await fetcherAPI<Expense[]>(url.toString(), {
        signal: abortController.signal,
        headers: { "x-user-id": user?.id || "" },
      });

      setExpenses(expenses);
    } catch (err) {
      if (!(err instanceof Error)) {
        console.error("Something went wrong");
        return;
      }

      if (err.name === "AbortError") {
        return;
      }

      console.error("Error fetching expenses:", err.message);
    } finally {
      setLoading(false);
      if (abortControllerRef.current === abortController) {
        abortControllerRef.current = null;
      }
    }
  }, [user, filter]);

  useEffect(() => {
    fetchExpenses();

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
    };
  }, [fetchExpenses]);

  return { expenses, loading, fetchExpenses };
};
