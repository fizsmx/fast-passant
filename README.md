<div align="center">

# FAST PASSANT — University Internship Platform

**University internship management platform (UNIFRANZ)** engineered with **Clean Architecture** (`domain`, `use-cases`, `infrastructure`, `presentation`), **React 18**, **TypeScript**, **Tailwind CSS**, and **Vitest** unit test coverage.

[![CI](https://github.com/fizsmx/fast-passant/actions/workflows/ci.yml/badge.svg)](https://github.com/fizsmx/fast-passant/actions/workflows/ci.yml)
[![React 18](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-38B2AC?style=for-the-badge)](./LICENSE)

</div>

---

## Clean Architecture

The application strictly separates business rules from UI and storage adapters so every core use case is independently unit-tested with Vitest.

```mermaid
flowchart LR
  subgraph Presentation["Presentation Layer (React + Tailwind)"]
    UI1["RegisterUserView"]
    UI2["CompatibleOffersView"]
    UI3["Navbar (Theme Toggle)"]
  end

  subgraph UseCases["Application Use Cases"]
    UC1["RegisterUserUseCase"]
    UC2["GetCompatibleOffersUseCase"]
    UC3["ThemePreferenceService"]
  end

  subgraph Domain["Domain Layer (Framework-Free)"]
    E1["User & InternshipOffer Entities"]
    E2["DomainError"]
    R1["IUserRepository & IInternshipOfferRepository"]
  end

  subgraph Infra["Infrastructure Layer"]
    LS1["LocalStorageUserRepository"]
    LS2["LocalStorageOfferRepository"]
  end

  UI1 --> UC1
  UI2 --> UC2
  UI3 --> UC3
  UC1 --> R1
  UC2 --> R1
  UC1 --> E1
  UC2 --> E1
  LS1 -. implements .-> R1
  LS2 -. implements .-> R1
```

---

## Implemented User Stories (Sprint 1)

1. **`SCRUM-44` — Student Registration (`EP-01 Account Setup`)**
   - Registers students with academic details (full name, student ID, degree program, semester) and generates an activation link.
   - Enforces institutional `@unifranz.edu.bo` email validation and prevents duplicate accounts.
2. **`SCRUM-13` — Dark / Light Theme Switching (`EP-06 Platform Optimization`)**
   - Navbar theme toggle with `localStorage` persistence across sessions.
   - Automatic first-visit detection of OS color preference (`prefers-color-scheme: dark`).
3. **`SCRUM-9` — Profile-Compatible Internship Offers (`EP-02 Applications`)**
   - Automatically filters available internship agreements by the student's degree program and current semester.
   - Displays real-time available slots and informative empty states when no agreements match the student's academic level.

---

## Project Structure

```text
src/
├── domain/
│   ├── entities/          # User.ts, InternshipOffer.ts
│   ├── errors/            # DomainError.ts
│   └── repositories/      # IUserRepository.ts, IInternshipOfferRepository.ts
├── use-cases/
│   ├── register-user/     # RegisterUserUseCase.ts + Vitest unit tests
│   ├── compatible-offers/ # GetCompatibleOffersUseCase.ts + Vitest unit tests
│   └── theme-preference/  # ThemePreferenceService.ts + Vitest unit tests
├── infrastructure/
│   └── persistence/       # LocalStorage repository implementations
└── presentation/
    └── components/        # Navbar, RegisterUserView, CompatibleOffersView
```

---

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/fizsmx/fast-passant.git
cd fast-passant

# 2. Install dependencies
npm install

# 3. Run unit test suite (Vitest)
npm test

# 4. Build for production
npm run build

# 5. Start development server
npm run dev
```

---

## License

Released under the [MIT License](./LICENSE).

<div align="center">
  Built by <a href="https://github.com/fizsmx"><strong>Fisbert Chavez (@fizsmx)</strong></a>
</div>
