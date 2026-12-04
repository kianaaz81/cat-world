import catApi from "../../../services/catApi";
import type { Breed } from "../types/breed";

export const getBreeds = async (): Promise<Breed[]> => {
  const { data } = await catApi.get<Breed[]>("/breeds");

  return data;
};

export const getBreedById = async (
  breedId: string
): Promise<Breed> => {
  const { data } = await catApi.get<Breed>(
    `/breeds/${breedId}`
  );

  return data;
};