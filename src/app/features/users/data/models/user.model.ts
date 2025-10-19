export enum UserRole {
  Admin = 'admin',
  Manager = 'manager',
  User = 'user',
}

export interface UserDto {
  name: string;
  age: number;
  email: string;
  role: UserRole;
}

export interface IUser {
  id: number;
  name: string;
  age: number;
  email: string;
  role: UserRole;
}

export class User {
  id: number;
  name: string;
  age: number;
  email: string;
  role: UserRole;

  constructor(data: IUser) {
    this.id = data.id;
    this.name = data.name;
    this.age = data.age;
    this.email = data.email;
    this.role = data.role;
  }
}
