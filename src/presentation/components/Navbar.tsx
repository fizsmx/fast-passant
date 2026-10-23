import React from "react";
import {
  Briefcase,
  GraduationCap,
  Moon,
  Sun,
  UserPlus,
  CheckCircle2,
} from "lucide-react";
import { ThemeMode } from "../../use-cases/theme-preference/ThemePreferenceService";
import { StudentUser } from "../../domain/entities/User";

interface NavbarProps {
  activeTab: "register" | "offers";
  onTabChange: (tab: "register" | "offers") => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  currentUser: StudentUser;
  allUsers: StudentUser[];
  onSelectUser: (user: StudentUser) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  theme,
  onToggleTheme,
  currentUser,
  allUsers,
  onSelectUser,
}) => {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-white shadow-md shadow-orange-500/20 shrink-0">
            <GraduationCap className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
                FAST PASSANT
              </span>
              <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-950/90 dark:text-orange-300 border border-orange-200 dark:border-orange-800/60 whitespace-nowrap">
                UNIFRANZ
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden xl:block whitespace-nowrap">
              Plataforma de Gestión de Pasantías Universitarias
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/90 p-1 rounded-xl border border-slate-200/80 dark:border-slate-700/80 shrink-0">
          <button
            type="button"
            onClick={() => onTabChange("offers")}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === "offers"
                ? "bg-white dark:bg-slate-900 text-orange-600 dark:text-orange-400 shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Briefcase className="w-4 h-4 shrink-0" />
            <span>Ofertas Compatibles</span>
          </button>

          <button
            type="button"
            onClick={() => onTabChange("register")}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
              activeTab === "register"
                ? "bg-white dark:bg-slate-900 text-orange-600 dark:text-orange-400 shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <UserPlus className="w-4 h-4 shrink-0" />
            <span>Registrarse</span>
          </button>
        </nav>

        {/* Right Controls: Active Student Session + SCRUM-13 Dark Mode Switch */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Student Profile Selector */}
          <div className="hidden md:flex items-center gap-2 bg-slate-100 dark:bg-slate-800/80 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <div className="text-xs">
              <label htmlFor="active-user-select" className="sr-only">
                Perfil de estudiante activo
              </label>
              <select
                id="active-user-select"
                value={currentUser.id}
                onChange={(e) => {
                  const found = allUsers.find((u) => u.id === e.target.value);
                  if (found) onSelectUser(found);
                }}
                className="bg-transparent font-medium text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer max-w-[240px] truncate"
              >
                {allUsers.map((u) => (
                  <option
                    key={u.id}
                    value={u.id}
                    className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
                  >
                    {u.fullName} ({u.career} · {u.semester}° Sem)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* SCRUM-13: Interruptor de Modo Oscuro en la barra de navegación */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Modo Oscuro"
            title="Alternar entre Modo Claro y Modo Oscuro (SCRUM-13)"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold whitespace-nowrap transition-all shrink-0"
          >
            {theme === "dark" ? (
              <>
                <Sun className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Modo Claro</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Modo Oscuro</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
