import { useInfiniteQuery } from "@tanstack/react-query";
import { getCatImages } from "../services/catImage";

const PAGE_SIZE = 12;

export const useCatImages = () => {
  return useInfiniteQuery({
    queryKey: ["catImages"],

    queryFn: ({ pageParam }) =>
      getCatImages({
        page: pageParam,
        limit: PAGE_SIZE,
      }),

    initialPageParam: 0,

    getNextPageParam: (lastPage) => {
      const loadedImages =
        (lastPage.currentPage + 1) * PAGE_SIZE;

      if (loadedImages >= lastPage.totalCount) {
        return undefined;
      }

      return lastPage.currentPage + 1;
    },
  });
};