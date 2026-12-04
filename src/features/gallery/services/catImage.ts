import catApi from "../../../services/catApi";
import type { CatImagesResponse } from "../type/catImage";

interface GetCatImagesParams {
  page: number;
  limit?: number;
}

export const getCatImages = async ({
  page,
  limit = 12,
}: GetCatImagesParams): Promise<CatImagesResponse> => {
  const response = await catApi.get("/images/search", {
    params: {
      limit,
      page,
      order: "DESC",
      include_breeds: true,
    },
  });

  return {
    images: response.data,
    totalCount: Number(response.headers["pagination-count"] ?? 0),
    currentPage: page,
  };
};