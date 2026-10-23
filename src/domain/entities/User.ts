export type CareerName =
  | "Ingeniería de Sistemas"
  | "Ingeniería Comercial"
  | "Administración de Empresas"
  | "Derecho"
  | "Diseño Gráfico y Producción Crossmedia"
  | "Psicología";

export const AVAILABLE_CAREERS: CareerName[] = [
  "Ingeniería de Sistemas",
  "Ingeniería Comercial",
  "Administración de Empresas",
  "Derecho",
  "Diseño Gráfico y Producción Crossmedia",
  "Psicología",
];

export interface StudentUser {
  id: string;
  fullName: string;
  email: string;
  studentCode: string;
  career: CareerName;
  semester: number;
  passwordHash: string;
  isActivated: boolean;
  activationToken: string;
  createdAt: string;
}

export interface RegisterUserDTO {
  fullName: string;
  email: string;
  studentCode: string;
  career: CareerName;
  semester: number;
  password: string;
}
