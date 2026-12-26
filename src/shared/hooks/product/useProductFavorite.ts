import { useState } from "react";
import { useFavorites } from "./FavoritesContext";

interface UseProductFavoriteParams {
  productId: string;
}

export function useProductFavorite({ productId }: UseProductFavoriteParams) {
  const { isFavorite, setFavorite } = useFavorites();
  const [isTogglingFavorite, setIsTogglingFavorite] = useState(false);

  const favorited = isFavorite(productId);

  const handleToggleFavorite = async () => {
    const previous = favorited;

    setFavorite(productId, !previous);
    setIsTogglingFavorite(true);

    try {
      const response = await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      });

      if (response.status === 401) {
        setFavorite(productId, previous);
        window.location.href = "/login";
        return;
      }

      if (!response.ok) {
        throw new Error("Failed to update favorite");
      }

      const data = await response.json();
      setFavorite(productId, Boolean(data.favorited));
    } catch {
      setFavorite(productId, previous);
    } finally {
      setIsTogglingFavorite(false);
    }
  };

  return { favorited, isTogglingFavorite, handleToggleFavorite };
}