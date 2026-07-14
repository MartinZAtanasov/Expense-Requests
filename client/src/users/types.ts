export type UserRole = "employee" | "manager" | "finance";

export interface User {
  id: string;
  name: string;
  role: UserRole;
  managerId: string | null;
}

export interface UsersContextInterface {
  loading: boolean;
  user: User | undefined;
  users: User[];
  selectUser: (user: User) => void;
}

export type UseUsersAPIProps = {
  skip?: boolean;
};
