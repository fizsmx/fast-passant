import { InternshipOffer } from "../../domain/entities/InternshipOffer";
import { CareerName } from "../../domain/entities/User";
import { IInternshipOfferRepository } from "../../domain/repositories/IInternshipOfferRepository";

export const EMPTY_COMPATIBLE_OFFERS_MESSAGE =
  "Actualmente no hay convenios disponibles para tu nivel académico";

export interface StudentAcademicProfile {
  career: CareerName;
  semester: number;
}

export interface CompatibleOffersResult {
  offers: InternshipOffer[];
  totalCatalogCount: number;
  emptyMessage: string | null;
}

export class GetCompatibleOffersUseCase {
  constructor(private readonly offerRepository: IInternshipOfferRepository) {}

  async execute(
    profile: StudentAcademicProfile
  ): Promise<CompatibleOffersResult> {
    const allOffers = await this.offerRepository.findAll();

    // Criterio 1 y 2: Desplegar únicamente las ofertas correspondientes a la carrera
    // y nivel semestral del estudiante con cupos disponibles en tiempo real
    const compatible = allOffers.filter(
      (offer) =>
        offer.career === profile.career &&
        offer.minSemester <= profile.semester &&
        offer.availableSlots > 0
    );

    // Criterio 3: Mensaje exacto cuando no existen convenios o vacantes disponibles
    const emptyMessage =
      compatible.length === 0 ? EMPTY_COMPATIBLE_OFFERS_MESSAGE : null;

    return {
      offers: compatible,
      totalCatalogCount: allOffers.length,
      emptyMessage,
    };
  }
}
