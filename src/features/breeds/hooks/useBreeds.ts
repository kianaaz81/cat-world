import { useQuery } from "@tanstack/react-query";
import { getBreeds } from "../service/breedServices";

export const useBreeds = () => {
  return useQuery({
    queryKey: ["breeds"],
    queryFn: getBreeds,
    staleTime: 1000 * 60 * 30,
  });
};      