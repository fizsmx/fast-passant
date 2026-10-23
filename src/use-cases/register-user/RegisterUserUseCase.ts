import { RegisterUserDTO, StudentUser } from "../../domain/entities/User";
import {
  DuplicateEmailError,
  InvalidInstitutionalEmailError,
  ValidationError,
} from "../../domain/errors/DomainError";
import { IUserRepository } from "../../domain/repositories/IUserRepository";

const INSTITUTIONAL_DOMAIN_REGEX = /^[a-zA-Z0-9._%+-]+@unifranz\.edu\.bo$/i;

export interface RegisterUserResult {
  user: StudentUser;
  activationUrl: string;
  message: string;
}

export async function hashPasswordSecurely(password: string): Promise<string> {
  const salted = `fast-passant-salt-v1:${password}`;
  if (typeof crypto !== "undefined" && crypto.subtle) {
    try {
      const encoder = new TextEncoder();
      const data = encoder.encode(salted);
      const digest = await crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    } catch {
      // Fallback for non-HTTPS LAN origins where WebCrypto subtle may reject
    }
  }
  // Browser-safe deterministic hash fallback (works on HTTP LAN IPs like 192.168.x.x)
  let hash = 2166136261;
  for (let i = 0; i < salted.length; i++) {
    hash ^= salted.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return `fp_hash_${(hash >>> 0).toString(16).padStart(8, "0")}_${btoa(
    encodeURIComponent(salted)
  )}`;
}

export class RegisterUserUseCase {
  constructor(private readonly userRepository: IUserRepository) {}

  static isValidInstitutionalEmail(email: string): boolean {
    return INSTITUTIONAL_DOMAIN_REGEX.test(email.trim());
  }

  async execute(input: RegisterUserDTO): Promise<RegisterUserResult> {
    const cleanEmail = input.email.trim().toLowerCase();
    const cleanName = input.fullName.trim();
    const cleanCode = input.studentCode.trim().toUpperCase();

    if (!cleanName || cleanName.length < 3) {
      throw new ValidationError("El nombre completo es obligatorio.");
    }

    if (!cleanCode) {
      throw new ValidationError("El código estudiantil es obligatorio.");
    }

    if (input.semester < 1 || input.semester > 10) {
      throw new ValidationError("El semestre debe estar entre 1 y 10.");
    }

    if (!input.password || input.password.length < 8) {
      throw new ValidationError(
        "La contraseña debe tener al menos 8 caracteres."
      );
    }

    // Criterio 2: Validación de dominio institucional oficial (@unifranz.edu.bo)
    if (!RegisterUserUseCase.isValidInstitutionalEmail(cleanEmail)) {
      throw new InvalidInstitutionalEmailError();
    }

    // Criterio 3: Verificación de correo duplicado en base de datos
    const existingUser = await this.userRepository.findByEmail(cleanEmail);
    if (existingUser) {
      throw new DuplicateEmailError();
    }

    // Criterio 1: Creación de cuenta y generación de enlace de activación
    const passwordHash = await hashPasswordSecurely(input.password);
    const activationToken = `act_${Date.now().toString(36)}_${Math.random()
      .toString(36)
      .substring(2, 10)}`;

    const newUser: StudentUser = {
      id: `usr_${Date.now().toString(36)}`,
      fullName: cleanName,
      email: cleanEmail,
      studentCode: cleanCode,
      career: input.career,
      semester: Number(input.semester),
      passwordHash,
      isActivated: false,
      activationToken,
      createdAt: new Date().toISOString(),
    };

    const saved = await this.userRepository.save(newUser);
    const activationUrl = `https://fast-passant.unifranz.edu.bo/activate?token=${activationToken}`;

    return {
      user: saved,
      activationUrl,
      message:
        "Cuenta creada exitosamente. Se ha enviado un enlace de activación a tu correo institucional.",
    };
  }

  async activateAccount(token: string): Promise<StudentUser> {
    const user = await this.userRepository.findByActivationToken(token);
    if (!user) {
      throw new ValidationError("El enlace de activación no es válido o expiró.");
    }
    const activated: StudentUser = {
      ...user,
      isActivated: true,
    };
    return this.userRepository.save(activated);
  }
}
