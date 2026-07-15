import { User } from "./users.model";
import { INITIAL_USERS } from "./data";

class UsersRepository {
  private users: User[] = [];

  constructor() {
    this.users = INITIAL_USERS;
  }

  public getAll() {
    return this.users;
  }

  public getUser(id: string) {
    return this.users.find((user) => user.id === id);
  }

  public getFinanceUsers() {
    return this.users.filter((user) => user.role === "finance");
  }
}

export const usersRepository = new UsersRepository();
