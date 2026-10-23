import React, { useEffect, useState } from "react";
import {
  Building2,
  MapPin,
  Clock,
  Users,
  BadgeCheck,
  Filter,
  Sparkles,
  FolderSearch,
  Plus,
  Minus,
} from "lucide-react";
import { InternshipOffer } from "../../domain/entities/InternshipOffer";
import {
  AVAILABLE_CAREERS,
  CareerName,
  StudentUser,
} from "../../domain/entities/User";
import { GetCompatibleOffersUseCase } from "../../use-cases/compatible-offers/GetCompatibleOffersUseCase";
import { IInternshipOfferRepository } from "../../domain/repositories/IInternshipOfferRepository";

interface CompatibleOffersViewProps {
  currentUser: StudentUser;
  offersUseCase: GetCompatibleOffersUseCase;
  offerRepository: IInternshipOfferRepository;
  onUpdateUserAcademicProfile: (career: CareerName, semester: number) => void;
}

export const CompatibleOffersView: React.FC<CompatibleOffersViewProps> = ({
  currentUser,
  offersUseCase,
  offerRepository,
  onUpdateUserAcademicProfile,
}) => {
  const [offers, setOffers] = useState<InternshipOffer[]>([]);
  const [emptyMessage, setEmptyMessage] = useState<string | null>(null);
  const [totalCatalog, setTotalCatalog] = useState<number>(0);
  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(null);

  const loadCompatibleOffers = async () => {
    const res = await offersUseCase.execute({
      career: currentUser.career,
      semester: currentUser.semester,
    });
    setOffers(res.offers);
    setEmptyMessage(res.emptyMessage);
    setTotalCatalog(res.totalCatalogCount);
  };

  useEffect(() => {
    loadCompatibleOffers();
  }, [currentUser.career, currentUser.semester]);

  const handleSlotChange = async (offerId: string, delta: number) => {
    await offerRepository.updateAvailableSlots(offerId, delta);
    await loadCompatibleOffers();
  };

  return (
    <div className="space-y-6">
      {/* Top Academic Profile Filter Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                <Sparkles className="w-4 h-4" />
                Catálogo Inteligente por Perfil Académico
              </span>
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300">
                SCRUM-9
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Ofertas de Pasantía Compatibles
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Mostrando convenios habilitados para{" "}
              <strong className="text-slate-800 dark:text-slate-200">
                {currentUser.career}
              </strong>{" "}
              hasta{" "}
              <strong className="text-slate-800 dark:text-slate-200">
                {currentUser.semester}° Semestre
              </strong>{" "}
              ({offers.length} compatibles de {totalCatalog} convenios totales).
            </p>
          </div>

          {/* Interactive Academic Profile Controls */}
          <div className="flex flex-wrap items-center gap-3 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200/80 dark:border-slate-700/70">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Filter className="w-4 h-4 text-orange-500" />
              <span>Simular Perfil:</span>
            </div>

            <select
              aria-label="Filtrar por Carrera"
              value={currentUser.career}
              onChange={(e) =>
                onUpdateUserAcademicProfile(
                  e.target.value as CareerName,
                  currentUser.semester
                )
              }
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              {AVAILABLE_CAREERS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              aria-label="Filtrar por Semestre"
              value={currentUser.semester}
              onChange={(e) =>
                onUpdateUserAcademicProfile(
                  currentUser.career,
                  Number(e.target.value)
                )
              }
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-200"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((s) => (
                <option key={s} value={s}>
                  {s}° Semestre
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Criterio 3: Empty State when no agreements match academic level */}
      {emptyMessage ? (
        <div
          role="status"
          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center shadow-sm max-w-2xl mx-auto"
        >
          <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-950/70 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto mb-4">
            <FolderSearch className="w-7 h-7" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
            {emptyMessage}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
            Tu perfil actual ({currentUser.career} · {currentUser.semester}°
            Semestre) aún no alcanza el semestre mínimo requerido por los
            convenios vigentes o no registra cupos libres.
          </p>
          <button
            type="button"
            onClick={() =>
              onUpdateUserAcademicProfile("Ingeniería de Sistemas", 7)
            }
            className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-semibold transition"
          >
            Restaurar perfil Ingeniería de Sistemas (7° Semestre)
          </button>
        </div>
      ) : (
        /* Criterio 1 & 2: Compatible Offer Cards + Real-time Available Slots */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {offers.map((offer) => {
            const isSelected = selectedOfferId === offer.id;
            return (
              <article
                key={offer.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm hover:border-orange-400 dark:hover:border-orange-500/70 transition flex flex-col justify-between"
              >
                <div>
                  {/* Company Header & Real-time Slots Badge */}
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                        <Building2 className="w-3.5 h-3.5 text-orange-500" />
                        <span>{offer.companyName}</span>
                        {offer.companyVerified && (
                          <span
                            title="Convenio Institucional Verificado"
                            className="inline-flex items-center text-emerald-600 dark:text-emerald-400"
                          >
                            <BadgeCheck className="w-4 h-4" />
                          </span>
                        )}
                      </div>
                      <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                        {offer.title}
                      </h2>
                    </div>

                    {/* Criterio 2: Cupos disponibles en tiempo real */}
                    <div className="flex flex-col items-end shrink-0">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        {offer.availableSlots} de {offer.totalSlots} cupos
                        disponibles
                      </span>
                      <span className="text-[10px] text-slate-400 mt-1">
                        Tiempo real · {offer.convenioCode}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                    {offer.description}
                  </p>

                  {/* Metadata Pills */}
                  <div className="flex flex-wrap gap-2 mb-4 text-xs">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {offer.city} · {offer.modality}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      {offer.durationMonths} meses ({offer.stipendBs} Bs/mes)
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 font-semibold">
                      Requisito: {offer.minSemester}° Semestre o sup.
                    </span>
                  </div>

                  {/* Expanded Company & Requirements Details */}
                  {isSelected && (
                    <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3 text-xs">
                      <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                        <span>
                          <strong>Sector Empresarial:</strong>{" "}
                          {offer.companySector}
                        </span>
                        <span>
                          <strong>Código de Convenio:</strong>{" "}
                          {offer.convenioCode}
                        </span>
                      </div>
                      <div>
                        <strong className="text-slate-800 dark:text-slate-200 block mb-1">
                          Requisitos del Convenio:
                        </strong>
                        <ul className="list-disc list-inside space-y-1 text-slate-600 dark:text-slate-300">
                          {offer.requirements.map((req) => (
                            <li key={req}>{req}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Footer: Inspect Company + Real-time Slot Simulator */}
                <div className="pt-4 mt-2 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedOfferId(isSelected ? null : offer.id)
                    }
                    className="text-xs font-semibold text-orange-600 dark:text-orange-400 hover:underline"
                  >
                    {isSelected
                      ? "Ocultar información de la empresa"
                      : "Revisar información de la empresa y cupos"}
                  </button>

                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      Cupos:
                    </span>
                    <button
                      type="button"
                      title="Simular ocupación de cupo en tiempo real"
                      onClick={() => handleSlotChange(offer.id, -1)}
                      className="p-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Simular liberación de cupo en tiempo real"
                      onClick={() => handleSlotChange(offer.id, 1)}
                      className="p-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
