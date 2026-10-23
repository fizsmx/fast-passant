import { InternshipOffer } from "../../domain/entities/InternshipOffer";
import { IInternshipOfferRepository } from "../../domain/repositories/IInternshipOfferRepository";

const OFFERS_STORAGE_KEY = "fast_passant_offers_v1";

export const INITIAL_OFFERS: InternshipOffer[] = [
  {
    id: "off_1",
    title: "Desarrollador Fullstack Junior & Cloud",
    companyName: "IT911 SRL",
    companySector: "Tecnología y Consultoría TI",
    companyVerified: true,
    convenioCode: "CONV-UNIFRANZ-2026-014",
    city: "La Paz",
    modality: "Híbrido",
    career: "Ingeniería de Sistemas",
    minSemester: 6,
    totalSlots: 5,
    availableSlots: 3,
    durationMonths: 6,
    stipendBs: 1800,
    description:
      "Participación activa en el desarrollo de microservicios web, tableros de monitoreo e integraciones con APIs REST y Cloud.",
    requirements: [
      "TypeScript / React y Node.js",
      "Modelado de bases de datos SQL",
      "Control de versiones con Git y metodologías Scrum",
    ],
    updatedAt: "2026-10-22T18:00:00.000Z",
  },
  {
    id: "off_2",
    title: "Pasante de Ingeniería de Datos & BigQuery",
    companyName: "Banco Bisa S.A.",
    companySector: "Banca y Finanzas",
    companyVerified: true,
    convenioCode: "CONV-UNIFRANZ-2026-021",
    city: "La Paz",
    modality: "Presencial",
    career: "Ingeniería de Sistemas",
    minSemester: 7,
    totalSlots: 4,
    availableSlots: 2,
    durationMonths: 6,
    stipendBs: 2100,
    description:
      "Apoyo en pipelines de datos analíticos, automatización de reportes regulatorios y aseguramiento de calidad de datos.",
    requirements: [
      "SQL Avanzado y Python",
      "Conocimientos de ETL y modelado dimensional",
      "7mo semestre o superior en Ingeniería de Sistemas",
    ],
    updatedAt: "2026-10-22T19:30:00.000Z",
  },
  {
    id: "off_3",
    title: "Arquitectura de Ciberseguridad & DevSecOps",
    companyName: "Yacimientos Digitales Tech",
    companySector: "Ciberseguridad",
    companyVerified: true,
    convenioCode: "CONV-UNIFRANZ-2026-033",
    city: "Santa Cruz",
    modality: "Remoto",
    career: "Ingeniería de Sistemas",
    minSemester: 9,
    totalSlots: 2,
    availableSlots: 2,
    durationMonths: 6,
    stipendBs: 2400,
    description:
      "Auditoría de seguridad de aplicaciones web, análisis de vulnerabilidades OWASP Top 10 y hardening de contenedores.",
    requirements: [
      "9no semestre o superior",
      "Seguridad en redes y contenedores Docker",
      "Pruebas de penetración y análisis estático",
    ],
    updatedAt: "2026-10-22T20:00:00.000Z",
  },
  {
    id: "off_4",
    title: "Analista de Inteligencia Comercial y Trade Marketing",
    companyName: "CBN (Cervecería Boliviana Nacional)",
    companySector: "Consumo Masivo",
    companyVerified: true,
    convenioCode: "CONV-UNIFRANZ-2026-045",
    city: "La Paz",
    modality: "Híbrido",
    career: "Ingeniería Comercial",
    minSemester: 7,
    totalSlots: 6,
    availableSlots: 4,
    durationMonths: 6,
    stipendBs: 1950,
    description:
      "Análisis de indicadores comerciales, segmentación de clientes B2B y seguimiento de campañas estratégicas regionales.",
    requirements: [
      "Dominio de Excel avanzado y Power BI",
      "Estadística aplicada y proyecciones de ventas",
      "7mo semestre o superior",
    ],
    updatedAt: "2026-10-22T17:15:00.000Z",
  },
  {
    id: "off_5",
    title: "Gestión de Talento y Procesos Organizacionales",
    companyName: "Grupo Venado",
    companySector: "Industria Alimenticia",
    companyVerified: true,
    convenioCode: "CONV-UNIFRANZ-2026-052",
    city: "Cochabamba",
    modality: "Presencial",
    career: "Administración de Empresas",
    minSemester: 6,
    totalSlots: 3,
    availableSlots: 1,
    durationMonths: 5,
    stipendBs: 1600,
    description:
      "Optimización de flujos administrativos, control de KPIs operativos y soporte en gestión de convenios corporativos.",
    requirements: [
      "Gestión por procesos y KPIs",
      "6to semestre o superior",
    ],
    updatedAt: "2026-10-22T16:40:00.000Z",
  },
  {
    id: "off_6",
    title: "Asistente Legal Corporativo y Contratos",
    companyName: "Estudio Jurídico Moreno & Asociados",
    companySector: "Servicios Legales",
    companyVerified: true,
    convenioCode: "CONV-UNIFRANZ-2026-061",
    city: "La Paz",
    modality: "Presencial",
    career: "Derecho",
    minSemester: 8,
    totalSlots: 3,
    availableSlots: 2,
    durationMonths: 6,
    stipendBs: 1700,
    description:
      "Revisión de contratos mercantiles, seguimiento de trámites societarios y elaboración de informes jurídicos.",
    requirements: [
      "Derecho Comercial y Laboral aprobado",
      "8vo semestre o superior en Derecho",
    ],
    updatedAt: "2026-10-22T15:10:00.000Z",
  },
];

export class LocalStorageOfferRepository implements IInternshipOfferRepository {
  private loadOffers(): InternshipOffer[] {
    if (typeof window === "undefined" || !window.localStorage) {
      return INITIAL_OFFERS.map((o) => ({ ...o }));
    }
    const raw = window.localStorage.getItem(OFFERS_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(
        OFFERS_STORAGE_KEY,
        JSON.stringify(INITIAL_OFFERS)
      );
      return INITIAL_OFFERS.map((o) => ({ ...o }));
    }
    try {
      return JSON.parse(raw) as InternshipOffer[];
    } catch {
      return INITIAL_OFFERS.map((o) => ({ ...o }));
    }
  }

  private persistOffers(offers: InternshipOffer[]): void {
    if (typeof window !== "undefined" && window.localStorage) {
      window.localStorage.setItem(OFFERS_STORAGE_KEY, JSON.stringify(offers));
    }
  }

  async findAll(): Promise<InternshipOffer[]> {
    return this.loadOffers();
  }

  async findById(id: string): Promise<InternshipOffer | null> {
    const offers = this.loadOffers();
    return offers.find((o) => o.id === id) || null;
  }

  async updateAvailableSlots(
    offerId: string,
    delta: number
  ): Promise<InternshipOffer> {
    const offers = this.loadOffers();
    const index = offers.findIndex((o) => o.id === offerId);
    if (index === -1) {
      throw new Error(`Oferta ${offerId} no encontrada`);
    }
    const current = offers[index];
    const nextSlots = Math.max(
      0,
      Math.min(current.totalSlots, current.availableSlots + delta)
    );
    const updated: InternshipOffer = {
      ...current,
      availableSlots: nextSlots,
      updatedAt: new Date().toISOString(),
    };
    offers[index] = updated;
    this.persistOffers(offers);
    return updated;
  }
}
