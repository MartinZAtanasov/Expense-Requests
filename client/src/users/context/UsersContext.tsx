import { createContext, PropsWithChildren, useContext, useState } from "react";
import { User, UsersContextInterface } from "../types";
import { useUsersAPI } from "../hooks/useUsersAPI";

export const UsersContext = createContext<UsersContextInterface>({
  loading: true,
  user: undefined,
  users: [],
  selectUser: () => {},
});

export const useUsersContext = () => useContext(UsersContext);

export const UsersContextProvider = ({ children }: PropsWithChildren) => {
  const { loading, users } = useUsersAPI({ skip: false });
  const [user, setUser] = useState<UsersContextInterface["user"]>();

  const selectUser = (user: User) => setUser(user);

  return (
    <UsersContext.Provider value={{ user, loading, users, selectUser }}>
      {children}
    </UsersContext.Provider>
  );
};
