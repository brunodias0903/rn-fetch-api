import { useCallback } from "react";
import { FlatList } from "react-native";

import { Pokemon } from "../hooks/use-poke-api";
import { pokemonListStyles } from "../styles/pokemon-list.styles";
import { PokemonCard } from "./PokemonCard";
import { StateMessage } from "./StateMessage";

type PokemonListProps = {
  pokemons: Pokemon[];
  refreshing: boolean;
  onRefresh: () => void;
};

export function PokemonList({
  pokemons,
  refreshing,
  onRefresh,
}: PokemonListProps) {
  const renderItem = useCallback(
    ({ item }: { item: Pokemon }) => <PokemonCard pokemon={item} />,
    []
  );

  return (
    <FlatList
      data={pokemons}
      keyExtractor={(item) => item.id.toString()}
      renderItem={renderItem}
      style={pokemonListStyles.list}
      refreshing={refreshing}
      onRefresh={onRefresh}
      contentContainerStyle={
        pokemons.length === 0
          ? pokemonListStyles.emptyContainer
          : pokemonListStyles.listContainer
      }
      ListEmptyComponent={
        <StateMessage
          title="Nenhum dado encontrado"
          message="Tente atualizar para buscar novos pokémons."
        />
      }
    />
  );
}
