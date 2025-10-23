import axios from "axios";
import { useCallback, useEffect, useState } from "react";

export type Pokemon = {
  id: number;
  name: string;
  image: string | null;
  types: string[];
};

const BASE_URL = "https://pokeapi.co/api/v2/pokemon";
const DEFAULT_LIMIT = 20;

export function usePokeApi(limit: number = DEFAULT_LIMIT) {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fetchPokemons = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const listResponse = await axios.get(BASE_URL, {
        params: { limit },
      });

      const detailedPokemons: Pokemon[] = await Promise.all(
        listResponse.data.results.map(
          async (item: { url: string; name: string }) => {
            try {
              const detailResponse = await axios.get(item.url);

              const detail = detailResponse.data;
              const artwork =
                detail.sprites?.other?.["official-artwork"]?.front_default ??
                detail.sprites?.front_default ??
                null;

              return {
                id: detail.id,
                name: detail.name,
                image: artwork,
                types: detail.types.map(
                  (entry: { type: { name: string } }) => entry.type.name
                ),
              } as Pokemon;
            } catch (detailError) {
              throw new Error(
                detailError instanceof Error
                  ? detailError.message
                  : "Erro ao buscar detalhes do Pokémon."
              );
            }
          }
        )
      );

      setPokemons(detailedPokemons);
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Algo inesperado aconteceu. Tente novamente.";
      setErrorMessage(message);
      setPokemons([]);
    } finally {
      setIsLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    fetchPokemons();
  }, [fetchPokemons]);

  return {
    pokemons,
    isLoading,
    errorMessage,
    reload: fetchPokemons,
  };
}
