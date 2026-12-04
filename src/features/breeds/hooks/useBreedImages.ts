import { useQuery } from "@tanstack/react-query";
import { getBreedImages } from "../service/breedImage";

export const useBreedImages = (breedId?: string) => {
  return useQuery({
    queryKey: ["breedImages", breedId],
    queryFn: () => getBreedImages(breedId!),
    enabled: Boolean(breedId),
    staleTime: 1000 * 60 * 30,
  });
};