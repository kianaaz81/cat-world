import catApi from "../../../services/catApi";
import type { BreedImage } from "../types/breed";

export const getBreedImages = async (
  breedId: string
): Promise<BreedImage[]> => {
  const { data } = await catApi.get<BreedImage[]>("/images/search", {
    params: {
      breed_ids: breedId,
      limit: 8,
    },
  });

  return data;
};      