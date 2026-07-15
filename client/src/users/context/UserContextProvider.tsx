import { createContext, PropsWithChildren, useState } from "react";
import { User, UserContextInterface } from "../types";

export const UserContext = createContext<UserContextInterface>({
  user: undefined,
  selectUser: () => {},
});

const LS_CACHE_KEY = "SELECTED_USER" as const;

export const UserContextProvider = ({ children }: PropsWithChildren) => {
  const cachedSelectedUser = localStorage.getItem(LS_CACHE_KEY);

  const [user, setUser] = useState<UserContextInterface["user"]>(
    cachedSelectedUser ? JSON.parse(cachedSelectedUser) : undefined,
  );

  const selectUser = (user?: User) => {
    setUser(user);
    if (user) {
      localStorage.setItem(LS_CACHE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(LS_CACHE_KEY);
    }
  };

  return (
    <UserContext.Provider value={{ user, selectUser }}>
      {children}
    </UserContext.Provider>
  );
};
