import { describe, it, expect, beforeEach } from "vitest";
import { RegisterUserUseCase } from "../RegisterUserUseCase";
import { LocalStorageUserRepository } from "../../../infrastructure/persistence/LocalStorageUserRepository";

describe("SCRUM-44: Registrar Usuario", () => {
  let repo: LocalStorageUserRepository;
  let useCase: RegisterUserUseCase;

  beforeEach(() => {
    window.localStorage.clear();
    repo = new LocalStorageUserRepository();
    useCase = new RegisterUserUseCase(repo);
  });

  it("Escenario 1: Crea la cuenta y genera un enlace de activación con datos académicos válidos", async () => {
    const result = await useCase.execute({
      fullName: "Ricardo Cespedes Rojas",
      email: "est.ricardo.cespedes@unifranz.edu.bo",
      studentCode: "SIS-112233",
      career: "Ingeniería de Sistemas",
      semester: 7,
      password: "PasswordSeguro123!",
    });

    expect(result.user.email).toBe("est.ricardo.cespedes@unifranz.edu.bo");
    expect(result.user.isActivated).toBe(false);
    expect(result.activationUrl).toContain("https://fast-passant.unifranz.edu.bo/activate?token=");

    const activated = await useCase.activateAccount(result.user.activationToken);
    expect(activated.isActivated).toBe(true);
  });

  it("Escenario 2: Rechaza correos fuera del dominio institucional con 'Solo se permiten correos institucionales válidos'", async () => {
    await expect(
      useCase.execute({
        fullName: "Usuario Externo",
        email: "usuario.externo@gmail.com",
        studentCode: "SIS-999999",
        career: "Ingeniería de Sistemas",
        semester: 6,
        password: "PasswordSeguro123!",
      })
    ).rejects.toThrow("Solo se permiten correos institucionales válidos");
  });

  it("Escenario 3: Detiene el registro si el correo ya existe con 'Este correo ya tiene una cuenta asociada'", async () => {
    await expect(
      useCase.execute({
        fullName: "Fisbert Chavez Duplicado",
        email: "est.fisbertyasmani.chavez.ha@unifranz.edu.bo",
        studentCode: "SIS-948201",
        career: "Ingeniería de Sistemas",
        semester: 7,
        password: "PasswordSeguro123!",
      })
    ).rejects.toThrow("Este correo ya tiene una cuenta asociada");
  });
});
