import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";
import { User, UsersContextInterface } from "../types";

export const UsersContext = createContext<UsersContextInterface>({
  loading: true,
  user: undefined,
  users: [],
  selectUser: () => {},
});

export const useUsersContext = () => useContext(UsersContext);

export const UsersContextProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<UsersContextInterface["user"]>();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3001/api/users")
      .then((res) => res.json())
      .then((users: User[]) => setUsers(users))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const selectUser = (user: User) => setUser(user);

  return (
    <UsersContext.Provider value={{ user, loading, users, selectUser }}>
      {children}
    </UsersContext.Provider>
  );
};
