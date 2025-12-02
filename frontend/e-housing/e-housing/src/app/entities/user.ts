export class User {
  id: number | undefined;
  firstName: string;
  lastName: string;
  createdAt?: Date;
  updatedAt?: Date;


  constructor(firstName: string, lastName: string, createdAt?: Date, updatedAt?: Date, id?: number, ) {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }
}
