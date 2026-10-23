import { describe, it, expect, beforeEach } from "vitest";
import {
  EMPTY_COMPATIBLE_OFFERS_MESSAGE,
  GetCompatibleOffersUseCase,
} from "../GetCompatibleOffersUseCase";
import { LocalStorageOfferRepository } from "../../../infrastructure/persistence/LocalStorageOfferRepository";

describe("SCRUM-9: Visualización de Ofertas Compatibles por Perfil", () => {
  let repo: LocalStorageOfferRepository;
  let useCase: GetCompatibleOffersUseCase;

  beforeEach(() => {
    window.localStorage.clear();
    repo = new LocalStorageOfferRepository();
    useCase = new GetCompatibleOffersUseCase(repo);
  });

  it("Escenario 1: Despliega únicamente las ofertas correspondientes a la carrera y semestre actual del estudiante", async () => {
    const result = await useCase.execute({
      career: "Ingeniería de Sistemas",
      semester: 7,
    });

    // En semestre 7 de Ingeniería de Sistemas aplican off_1 (min 6) y off_2 (min 7), pero NO off_3 (min 9) ni otras carreras
    expect(result.offers.length).toBe(2);
    expect(
      result.offers.every(
        (o) => o.career === "Ingeniería de Sistemas" && o.minSemester <= 7
      )
    ).toBe(true);
    expect(result.emptyMessage).toBeNull();
  });

  it("Escenario 2: Muestra el número de cupos disponibles actualizados en tiempo real", async () => {
    await repo.updateAvailableSlots("off_1", -1);
    const result = await useCase.execute({
      career: "Ingeniería de Sistemas",
      semester: 7,
    });
    const offer1 = result.offers.find((o) => o.id === "off_1");
    expect(offer1?.availableSlots).toBe(2);
  });

  it("Escenario 3: Muestra 'Actualmente no hay convenios disponibles para tu nivel académico' cuando no existen vacantes para su nivel", async () => {
    const result = await useCase.execute({
      career: "Derecho",
      semester: 3,
    });

    expect(result.offers).toHaveLength(0);
    expect(result.emptyMessage).toBe(EMPTY_COMPATIBLE_OFFERS_MESSAGE);
  });
});
