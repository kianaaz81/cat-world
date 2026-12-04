import api from "../../../services/api";
import type { CatFact } from "../types";

export const getCatFact = async (): Promise<CatFact> => {
  const { data } = await api.get<CatFact>("/fact");

  return data;
};