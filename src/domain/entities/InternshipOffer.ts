import { CareerName } from "./User";

export type OfferModality = "Presencial" | "Híbrido" | "Remoto";

export interface InternshipOffer {
  id: string;
  title: string;
  companyName: string;
  companySector: string;
  companyVerified: boolean;
  convenioCode: string;
  city: "La Paz" | "El Alto" | "Cochabamba" | "Santa Cruz";
  modality: OfferModality;
  career: CareerName;
  minSemester: number;
  totalSlots: number;
  availableSlots: number;
  durationMonths: number;
  stipendBs: number;
  description: string;
  requirements: string[];
  updatedAt: string;
}
