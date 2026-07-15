import { User } from "../types";
import { API_BASE_PATH } from "../../shared/constants";
import { useGetFetchAPI } from "../../shared/useGetFetchAPI";

export const useUsersAPI = () => {
  const { data, loading } = useGetFetchAPI<User[]>({
    url: `${API_BASE_PATH}/users`,
  });

  return { users: data || [], loading };
};
