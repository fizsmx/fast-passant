import { StudentUser } from "../../domain/entities/User";
import { IUserRepository } from "../../domain/repositories/IUserRepository";

const STORAGE_KEY = "fast_passant_users_v1";

const INITIAL_USERS: StudentUser[] = [
  {
    id: "usr_seed_1",
    fullName: "Fisbert Yasmani Chavez Hanco",
    email: "est.fisbertyasmani.chavez.ha@unifranz.edu.bo",
    studentCode: "SIS-948201",
    career: "Ingeniería de Sistemas",
    semester: 7,
    passwordHash: "seeded_hash_1",
    isActivated: true,
    activationToken: "act_seed_1",
    createdAt: "2026-10-01T10:00:00.000Z",
  },
  {
    id: "usr_seed_2",
    fullName: "Alexandro Saavedra Paredes",
    email: "est.alexandro.saavedra@unifranz.edu.bo",
    studentCode: "COM-738192",
    career: "Ingeniería Comercial",
    semester: 8,
    passwordHash: "seeded_hash_2",
    isActivated: true,
    activationToken: "act_seed_2",
    createdAt: "2026-10-02T14:30:00.000Z",
  },
  {
    id: "usr_seed_3",
    fullName: "Andreu Nicolau Rosas Vargas",
    email: "est.andreu.rosas@unifranz.edu.bo",
    studentCode: "DER-619204",
    career: "Derecho",
    semester: 3,
    passwordHash: "seeded_hash_3",
    isActivated: true,
    activationToken: "act_seed_3",
    createdAt: "2026-10-03T09:15:00.000Z",
  },
];

export class LocalStorageUserRepository implements IUserRepository {
  private loadUsers(): StudentUser[] {
    if (typeof window === "undefined" || !window.localStorage) {
      return [...INITIAL_USERS];
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_USERS));
      return [...INITIAL_USERS];
    }
    try {
      return JSON.parse(raw) as StudentUser[];
    } catch {
      return [...INITIAL_USERS];
    }
  }

  private persistUsers(users: StudentUser[]): void {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    }
  }

  async findByEmail(email: string): Promise<StudentUser | null> {
    const normalized = email.trim().toLowerCase();
    const users = this.loadUsers();
    return users.find((u) => u.email.toLowerCase() === normalized) || null;
  }

  async findById(id: string): Promise<StudentUser | null> {
    const users = this.loadUsers();
    return users.find((u) => u.id === id) || null;
  }

  async findByActivationToken(token: string): Promise<StudentUser | null> {
    const users = this.loadUsers();
    return users.find((u) => u.activationToken === token) || null;
  }

  async save(user: StudentUser): Promise<StudentUser> {
    const users = this.loadUsers();
    const index = users.findIndex((u) => u.id === user.id);
    if (index >= 0) {
      users[index] = user;
    } else {
      users.unshift(user);
    }
    this.persistUsers(users);
    return user;
  }

  async listAll(): Promise<StudentUser[]> {
    return this.loadUsers();
  }
}
