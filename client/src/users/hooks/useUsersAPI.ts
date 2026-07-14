import { User } from "../types";
import { API_BASE_PATH } from "../../shared/constants";
import { useFetchAPI } from "../../shared/useFetchAPI";

export const useUsersAPI = () => {
  const { data, loading } = useFetchAPI<User[]>({
    url: `${API_BASE_PATH}/users`,
  });

  return { users: data || [], loading };
};
