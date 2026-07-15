import { Expense, UseExpensesAPIProps } from "../types";
import { API_BASE_PATH } from "../../shared/constants";
import { useGetFetchAPI } from "../../shared/useGetFetchAPI";
import { useUserContext } from "../../users/hooks/useUserContext";

export const useExpensesAPI = ({ filter }: UseExpensesAPIProps) => {
  const { user } = useUserContext();

  const url = new URL(`${API_BASE_PATH}/expenses`);
  url.searchParams.append("filter", filter);

  const { data, loading } = useGetFetchAPI<Expense[]>({
    url: url.toString(),
    userId: user?.id,
  });

  return { expenses: data || [], loading };
};
