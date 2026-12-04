import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

 import type { CatImage } from "../features/gallery/type/catImage";

interface FavoriteStore {
  favorites: CatImage[];

  toggleFavorite: (cat: CatImage) => void;  

  isFavorite: (id: string) => boolean;

  removeFavorite: (id: string) => void;
}

export const useFavoriteStore = create<FavoriteStore>()(
  persist(
    (set, get) => ({
      favorites: [],

      toggleFavorite: (cat) => {
        const exists = get().isFavorite(cat.id);

        if (exists) {
          set((state) => ({
            favorites: state.favorites.filter(
              (item) => item.id !== cat.id
            ),
          }));
        } else {
          set((state) => ({
            favorites: [...state.favorites, cat],
          }));
        }
      },

      isFavorite: (id) =>
        get().favorites.some((item) => item.id === id),

      removeFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.filter(
            (item) => item.id !== id
          ),
        })),
    }),
    {
      name: "cat-world-favorites",
      storage: createJSONStorage(() => localStorage),
    }
  )
);