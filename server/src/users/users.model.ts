export type UserRole = "employee" | "manager" | "finance";

export interface User {
  id: string;
  name: string;
  role: UserRole;
  managerId: string | null;
}
