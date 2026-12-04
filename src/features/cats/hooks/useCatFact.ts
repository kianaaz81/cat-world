import { useQuery } from "@tanstack/react-query";
import { getCatFact } from "../services/catFactServices";

export const useCatFact = () => {
  return useQuery({
    queryKey: ["catFact"],
    queryFn: getCatFact,
    staleTime: 1000 * 60 * 5,
  });
};