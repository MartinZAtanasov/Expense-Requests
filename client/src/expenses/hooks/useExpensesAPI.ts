import { Expense, UseExpensesAPIProps } from "../types";
import { API_BASE_PATH } from "../../shared/constants";
import { useUsersContext } from "../../users/hooks/useUsersContext";
import { useGetFetchAPI } from "../../shared/useGetFetchAPI";

export const useExpensesAPI = ({ filter }: UseExpensesAPIProps) => {
  const { user } = useUsersContext();

  const url = new URL(`${API_BASE_PATH}/expenses`);
  url.searchParams.append("filter", filter);

  const { data, loading } = useGetFetchAPI<Expense[]>({
    url: url.toString(),
    userId: user?.id,
  });

  return { expenses: data || [], loading };
};
