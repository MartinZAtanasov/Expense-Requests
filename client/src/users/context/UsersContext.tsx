import { createContext, PropsWithChildren, useState } from "react";
import { User, UsersContextInterface } from "../types";
import { useUsersAPI } from "../hooks/useUsersAPI";

export const UsersContext = createContext<UsersContextInterface>({
  loading: true,
  user: undefined,
  users: [],
  selectUser: () => {},
});

const LS_CACHE_KEY = "SELECTED_USER" as const;

export const UsersContextProvider = ({ children }: PropsWithChildren) => {
  const cachedSelectedUser = localStorage.getItem(LS_CACHE_KEY);

  const { loading, users } = useUsersAPI({ skip: Boolean(cachedSelectedUser) });
  const [user, setUser] = useState<UsersContextInterface["user"]>(
    cachedSelectedUser ? JSON.parse(cachedSelectedUser) : undefined,
  );

  const selectUser = (user: User) => {
    setUser(user);
    localStorage.setItem(LS_CACHE_KEY, JSON.stringify(user));
  };

  return (
    <UsersContext.Provider value={{ user, loading, users, selectUser }}>
      {children}
    </UsersContext.Provider>
  );
};
