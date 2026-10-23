import React, { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Mail,
  ShieldCheck,
  UserPlus,
  ExternalLink,
  BookOpen,
  Lock,
  Hash,
  User,
} from "lucide-react";
import {
  AVAILABLE_CAREERS,
  CareerName,
  StudentUser,
} from "../../domain/entities/User";
import {
  RegisterUserResult,
  RegisterUserUseCase,
} from "../../use-cases/register-user/RegisterUserUseCase";

interface RegisterUserViewProps {
  registerUseCase: RegisterUserUseCase;
  onUserRegistered: (user: StudentUser) => void;
}

export const RegisterUserView: React.FC<RegisterUserViewProps> = ({
  registerUseCase,
  onUserRegistered,
}) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [studentCode, setStudentCode] = useState("");
  const [career, setCareer] = useState<CareerName>("Ingeniería de Sistemas");
  const [semester, setSemester] = useState<number>(7);
  const [password, setPassword] = useState("");

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [registrationResult, setRegistrationResult] =
    useState<RegisterUserResult | null>(null);
  const [isActivatedDone, setIsActivatedDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setRegistrationResult(null);
    setIsActivatedDone(false);

    try {
      const result = await registerUseCase.execute({
        fullName,
        email,
        studentCode,
        career,
        semester,
        password,
      });
      setRegistrationResult(result);
      onUserRegistered(result.user);
    } catch (err: any) {
      setErrorMessage(err.message || "Error al registrar usuario");
    }
  };

  const handleActivateNow = async () => {
    if (!registrationResult) return;
    try {
      const updated = await registerUseCase.activateAccount(
        registrationResult.user.activationToken
      );
      setRegistrationResult({
        ...registrationResult,
        user: updated,
      });
      setIsActivatedDone(true);
      onUserRegistered(updated);
    } catch (err: any) {
      setErrorMessage(err.message);
    }
  };

  const fillScenario = (type: "valid" | "non-institutional" | "duplicate") => {
    setErrorMessage(null);
    setRegistrationResult(null);
    setIsActivatedDone(false);

    if (type === "valid") {
      setFullName("Camila Vargas Mendoza");
      setEmail("est.camila.vargas@unifranz.edu.bo");
      setStudentCode("SIS-884120");
      setCareer("Ingeniería de Sistemas");
      setSemester(7);
      setPassword("Unifranz2026!");
    } else if (type === "non-institutional") {
      setFullName("Carlos Perez");
      setEmail("carlos.perez@gmail.com");
      setStudentCode("SIS-332190");
      setCareer("Ingeniería de Sistemas");
      setSemester(6);
      setPassword("Unifranz2026!");
    } else if (type === "duplicate") {
      setFullName("Fisbert Yasmani Chavez Hanco");
      setEmail("est.fisbertyasmani.chavez.ha@unifranz.edu.bo");
      setStudentCode("SIS-948201");
      setCareer("Ingeniería de Sistemas");
      setSemester(7);
      setPassword("Unifranz2026!");
    }
  };

  return (
    <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Column: Form */}
      <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8">
        <div className="flex items-center gap-3.5 mb-6">
          <div className="w-11 h-11 rounded-xl bg-orange-100 dark:bg-orange-950/80 text-orange-600 dark:text-orange-400 flex items-center justify-center shrink-0">
            <UserPlus className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                Registrar Usuario
              </h1>
              <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 whitespace-nowrap">
                SCRUM-44
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              Regístrate con tus datos académicos y correo institucional UNIFRANZ
            </p>
          </div>
        </div>

        {/* Error Alert (Criterios 2 y 3) */}
        {errorMessage && (
          <div
            role="alert"
            className="mb-6 p-4 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800/80 flex items-start gap-3 text-red-700 dark:text-red-300"
          >
            <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-red-600 dark:text-red-400" />
            <div className="text-sm font-semibold">{errorMessage}</div>
          </div>
        )}

        {/* Success + Activation Link (Criterio 1) */}
        {registrationResult && (
          <div
            role="status"
            className="mb-6 p-5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 text-emerald-900 dark:text-emerald-200 space-y-3"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
              <div>
                <p className="font-semibold text-sm">
                  {registrationResult.message}
                </p>
                <p className="text-xs text-emerald-700 dark:text-emerald-300 mt-1">
                  Estudiante:{" "}
                  <strong>{registrationResult.user.fullName}</strong> (
                  {registrationResult.user.career} ·{" "}
                  {registrationResult.user.semester}° Semestre)
                </p>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-white/90 dark:bg-slate-900/90 border border-emerald-200/80 dark:border-emerald-800/60 text-xs font-mono break-all">
              <span className="text-slate-400 block mb-1 font-sans">
                Enlace de activación enviado a {registrationResult.user.email}:
              </span>
              {registrationResult.activationUrl}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-xs font-medium">
                Estado de cuenta:{" "}
                {isActivatedDone || registrationResult.user.isActivated ? (
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                    Validada y Activa
                  </span>
                ) : (
                  <span className="text-amber-600 dark:text-amber-400 font-semibold">
                    Pendiente de activación
                  </span>
                )}
              </span>

              {!isActivatedDone && !registrationResult.user.isActivated && (
                <button
                  type="button"
                  onClick={handleActivateNow}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Confirmar Enlace de Activación
                </button>
              )}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
              Nombre Completo
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ej. Fisbert Yasmani Chavez Hanco"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
              Correo Institucional Oficial
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="est.nombre.apellido@unifranz.edu.bo"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
              Carrera Universitaria
            </label>
            <div className="relative">
              <BookOpen className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <select
                value={career}
                onChange={(e) => setCareer(e.target.value as CareerName)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {AVAILABLE_CAREERS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                Código Estudiantil
              </label>
              <div className="relative">
                <Hash className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={studentCode}
                  onChange={(e) => setStudentCode(e.target.value)}
                  placeholder="Ej. SIS-948201"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
                Semestre Actual
              </label>
              <select
                value={semester}
                onChange={(e) => setSemester(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((s) => (
                  <option key={s} value={s}>
                    {s}° Semestre
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5">
              Contraseña
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mínimo 8 caracteres"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm shadow-md shadow-orange-600/20 transition flex items-center justify-center gap-2"
          >
            <UserPlus className="w-4 h-4" />
            Registrarse
          </button>
        </form>
      </div>

      {/* Right Column: Acceptance Criteria Quick-Test Panel */}
      <div className="lg:col-span-5 space-y-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm mb-2">
            <ShieldCheck className="w-5 h-5 text-orange-500 shrink-0" />
            <span>Criterios de Aceptación (SCRUM-44)</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">
            Selecciona cualquiera de los escenarios para autocompletar el
            formulario y probar las validaciones de negocio:
          </p>

          <div className="space-y-3">
            <button
              type="button"
              onClick={() => fillScenario("valid")}
              className="w-full text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-600 bg-slate-50/70 dark:bg-slate-800/50 transition"
            >
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 block mb-1">
                1. Registro Académico Válido + Enlace de Activación
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 block leading-relaxed">
                Autocompleta con correo <code>@unifranz.edu.bo</code> nuevo y
                genera el enlace de activación.
              </span>
            </button>

            <button
              type="button"
              onClick={() => fillScenario("non-institutional")}
              className="w-full text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-600 bg-slate-50/70 dark:bg-slate-800/50 transition"
            >
              <span className="text-xs font-bold text-amber-600 dark:text-amber-400 block mb-1">
                2. Rechazo de Dominio No Institucional
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 block leading-relaxed">
                Prueba con <code>@gmail.com</code> → Muestra:{" "}
                <em>"Solo se permiten correos institucionales válidos"</em>.
              </span>
            </button>

            <button
              type="button"
              onClick={() => fillScenario("duplicate")}
              className="w-full text-left p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-red-400 dark:hover:border-red-600 bg-slate-50/70 dark:bg-slate-800/50 transition"
            >
              <span className="text-xs font-bold text-red-600 dark:text-red-400 block mb-1">
                3. Detección de Correo Ya Registrado
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 block leading-relaxed break-all">
                Prueba con{" "}
                <code>est.fisbertyasmani.chavez.ha@unifranz.edu.bo</code> →
                Muestra: <em>"Este correo ya tiene una cuenta asociada"</em>.
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
