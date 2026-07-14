import { User } from "./users.types";
import { INITIAL_USERS } from "./data";

class UsersRepository {
  private users: User[] = [];

  constructor() {
    this.users = INITIAL_USERS;
  }

  public getAll() {
    return this.users;
  }
}

export const userRepository = new UsersRepository();
