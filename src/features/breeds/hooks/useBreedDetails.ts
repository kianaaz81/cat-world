import { useQuery } from "@tanstack/react-query";
import { getBreedById } from "../service/breedServices";

export const useBreedDetails = (breedId?: string) => {
  return useQuery({
    queryKey: ["breed", breedId],
    queryFn: () => getBreedById(breedId!),
    enabled: Boolean(breedId),
    staleTime: 1000 * 60 * 30,
  });
};