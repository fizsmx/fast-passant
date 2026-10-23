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
    <header className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center text-white shadow-md shadow-orange-500/20">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg tracking-tight text-slate-900 dark:text-white">
                FAST PASSANT
              </span>
              <span className="text-[11px] font-semibold uppercase px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-950/80 dark:text-orange-300 border border-orange-200 dark:border-orange-800/60">
                UNIFRANZ · Sprint 1
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 hidden sm:block">
              Plataforma de Gestión de Pasantías Universitarias
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl border border-slate-200/70 dark:border-slate-700/70">
          <button
            type="button"
            onClick={() => onTabChange("offers")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === "offers"
                ? "bg-white dark:bg-slate-900 text-orange-600 dark:text-orange-400 shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Ofertas Compatibles</span>
            <span className="hidden md:inline text-[10px] px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 font-semibold">
              SCRUM-9
            </span>
          </button>

          <button
            type="button"
            onClick={() => onTabChange("register")}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === "register"
                ? "bg-white dark:bg-slate-900 text-orange-600 dark:text-orange-400 shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>Registrarse</span>
            <span className="hidden md:inline text-[10px] px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 font-semibold">
              SCRUM-44
            </span>
          </button>
        </nav>

        {/* Right Controls: Active Student Session + SCRUM-13 Dark Mode Switch */}
        <div className="flex items-center gap-3">
          {/* Student Profile Selector */}
          <div className="hidden lg:flex items-center gap-2 bg-slate-100 dark:bg-slate-800/70 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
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
                className="bg-transparent font-medium text-slate-800 dark:text-slate-200 focus:outline-none cursor-pointer"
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
            className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 hover:bg-slate-200/80 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-all"
          >
            {theme === "dark" ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">Modo Claro</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-600" />
                <span className="hidden sm:inline">Modo Oscuro</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
