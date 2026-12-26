"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

interface FavoritesContextValue {
  isFavorite: (productId: string) => boolean;
  setFavorite: (productId: string, value: boolean) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

async function getFavoriteProductIds(): Promise<string[]> {
  const res = await fetch("/api/favorites", { cache: "no-store" });

  if (!res.ok) return [];

  const favorites: { productId: string }[] = await res.json();
  return favorites.map((favorite) => favorite.productId);
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    getFavoriteProductIds()
      .then((ids) => setFavoriteIds(new Set(ids)))
      .catch((error) => console.error("Failed to load favorites", error));
  }, []);

  const isFavorite = useCallback(
    (productId: string) => favoriteIds.has(productId),
    [favoriteIds],
  );

  const setFavorite = useCallback((productId: string, value: boolean) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev);

      if (value) next.add(productId);
      else next.delete(productId);

      return next;
    });
  }, []);

  const contextValue = useMemo(
    () => ({ isFavorite, setFavorite }),
    [isFavorite, setFavorite],
  );

  return (
    <FavoritesContext.Provider value={contextValue}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used within FavoritesProvider");
  }

  return context;
}