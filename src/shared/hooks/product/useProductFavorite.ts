
import { useState, useEffect } from "react";
import { useFavorites } from "./FavoritesContext";

interface UseProductFavoriteParams {
  productId: string;
  initialFavorited?: boolean;
}

export function useProductFavorite({
  productId,
  initialFavorited = false,
}: UseProductFavoriteParams) {
  const { isFavorite, setFavorite } = useFavorites();
  const [isTogglingFavorite, setIsTogglingFavorite] = useState(false);

  useEffect(() => {
    setFavorite(productId, initialFavorited);
  }, [productId, initialFavorited, setFavorite]);

  const favorited = isFavorite(productId);

  const handleToggleFavorite = async () => {
    if (isTogglingFavorite) return;

    const previous = favorited;

    setIsTogglingFavorite(true);
    setFavorite(productId, !previous);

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
