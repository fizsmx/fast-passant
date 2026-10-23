import React, { useEffect, useMemo, useState } from "react";
import { CareerName, StudentUser } from "./domain/entities/User";
import { LocalStorageUserRepository } from "./infrastructure/persistence/LocalStorageUserRepository";
import { LocalStorageOfferRepository } from "./infrastructure/persistence/LocalStorageOfferRepository";
import { RegisterUserUseCase } from "./use-cases/register-user/RegisterUserUseCase";
import { GetCompatibleOffersUseCase } from "./use-cases/compatible-offers/GetCompatibleOffersUseCase";
import {
  ThemeMode,
  ThemePreferenceService,
} from "./use-cases/theme-preference/ThemePreferenceService";
import { Navbar } from "./presentation/components/Navbar";
import { RegisterUserView } from "./presentation/components/RegisterUserView";
import { CompatibleOffersView } from "./presentation/components/CompatibleOffersView";

export const App: React.FC = () => {
  const userRepository = useMemo(() => new LocalStorageUserRepository(), []);
  const offerRepository = useMemo(() => new LocalStorageOfferRepository(), []);
  const registerUseCase = useMemo(
    () => new RegisterUserUseCase(userRepository),
    [userRepository]
  );
  const offersUseCase = useMemo(
    () => new GetCompatibleOffersUseCase(offerRepository),
    [offerRepository]
  );

  // SCRUM-13: Inicializar preferencia visual (localStorage o Sistema Operativo)
  const [theme, setTheme] = useState<ThemeMode>(() =>
    ThemePreferenceService.getInitialTheme()
  );

  const [activeTab, setActiveTab] = useState<"register" | "offers">("register");
  const [users, setUsers] = useState<StudentUser[]>([]);
  const [currentUser, setCurrentUser] = useState<StudentUser>({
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
  });

  useEffect(() => {
    ThemePreferenceService.applyTheme(theme, false);
  }, [theme]);

  useEffect(() => {
    userRepository.listAll().then((list) => {
      setUsers(list);
      if (list.length > 0) {
        setCurrentUser(list[0]);
      }
    });
  }, [userRepository]);

  const handleToggleTheme = () => {
    setTheme((prev) => ThemePreferenceService.toggleTheme(prev));
  };

  const handleUserRegistered = async (newUser: StudentUser) => {
    const updatedList = await userRepository.listAll();
    setUsers(updatedList);
    setCurrentUser(newUser);
  };

  const handleUpdateAcademicProfile = async (
    career: CareerName,
    semester: number
  ) => {
    const updated: StudentUser = {
      ...currentUser,
      career,
      semester,
    };
    await userRepository.save(updated);
    const updatedList = await userRepository.listAll();
    setUsers(updatedList);
    setCurrentUser(updated);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        currentUser={currentUser}
        allUsers={users}
        onSelectUser={setCurrentUser}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "register" ? (
          <RegisterUserView
            registerUseCase={registerUseCase}
            onUserRegistered={handleUserRegistered}
          />
        ) : (
          <CompatibleOffersView
            currentUser={currentUser}
            offersUseCase={offersUseCase}
            offerRepository={offerRepository}
            onUpdateUserAcademicProfile={handleUpdateAcademicProfile}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800/80 py-4 text-center text-xs text-slate-500 dark:text-slate-400">
        FAST PASSANT · UNIFRANZ · Sprint 1 (SCRUM-44 · SCRUM-13 · SCRUM-9)
      </footer>
    </div>
  );
};

export default App;
