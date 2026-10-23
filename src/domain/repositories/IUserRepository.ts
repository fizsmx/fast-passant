import { StudentUser } from "../entities/User";

export interface IUserRepository {
  findByEmail(email: string): Promise<StudentUser | null>;
  findById(id: string): Promise<StudentUser | null>;
  findByActivationToken(token: string): Promise<StudentUser | null>;
  save(user: StudentUser): Promise<StudentUser>;
  listAll(): Promise<StudentUser[]>;
}
