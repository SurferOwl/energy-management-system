export class Auth {
  id: number | undefined;
  username: string;
  password: string;
  role: "admin" | "client";

  constructor(username: string, password: string, role: "admin" | "client", id?: number) {
    this.id = id;
    this.username = username;
    this.password = password;
    this.role = role;
  }
}
