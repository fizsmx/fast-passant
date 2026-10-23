import { InternshipOffer } from "../entities/InternshipOffer";

export interface IInternshipOfferRepository {
  findAll(): Promise<InternshipOffer[]>;
  findById(id: string): Promise<InternshipOffer | null>;
  updateAvailableSlots(offerId: string, delta: number): Promise<InternshipOffer>;
}
