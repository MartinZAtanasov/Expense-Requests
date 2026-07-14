import { useCallback, useEffect, useRef, useState } from "react";
import { User, UseUsersAPIProps } from "../types";
import { API_BASE_PATH } from "../../shared/constants";
import { fetcherAPI } from "../../shared/fetcherAPI";

export const useUsersAPI = ({ skip }: UseUsersAPIProps) => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchUsers = useCallback(async () => {
    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    setLoading(true);

    try {
      const users = await fetcherAPI<User[]>(`${API_BASE_PATH}/users`, {
        signal: abortController.signal,
      });
      setUsers(users);
    } catch (err) {
      if (!(err instanceof Error)) {
        console.error("Something went wrong");
        return;
      }

      if (err.name === "AbortError") {
        return;
      }

      console.error("Error fetching users:", err.message);
    } finally {
      setLoading(false);
      if (abortControllerRef.current === abortController) {
        abortControllerRef.current = null;
      }
    }
  }, []);

  useEffect(() => {
    if (!skip) {
      fetchUsers();
    }

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
        abortControllerRef.current = null;
      }
    };
  }, [skip, fetchUsers]);

  return { users, loading, fetchUsers };
};
