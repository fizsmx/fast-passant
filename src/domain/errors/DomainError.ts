export class DomainError extends Error {
  public readonly code: string;

  constructor(message: string, code: string) {
    super(message);
    this.name = "DomainError";
    this.code = code;
  }
}

export class InvalidInstitutionalEmailError extends DomainError {
  constructor() {
    super(
      "Solo se permiten correos institucionales válidos",
      "INVALID_INSTITUTIONAL_EMAIL"
    );
    this.name = "InvalidInstitutionalEmailError";
  }
}

export class DuplicateEmailError extends DomainError {
  constructor() {
    super("Este correo ya tiene una cuenta asociada", "DUPLICATE_EMAIL");
    this.name = "DuplicateEmailError";
  }
}

export class ValidationError extends DomainError {
  constructor(message: string) {
    super(message, "VALIDATION_ERROR");
    this.name = "ValidationError";
  }
}
