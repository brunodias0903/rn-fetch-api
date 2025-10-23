import { Image, Text, View } from "react-native";

import { Pokemon } from "../hooks/use-poke-api";
import { pokemonCardStyles } from "../styles/pokemon-card.styles";

type PokemonCardProps = {
  pokemon: Pokemon;
};

export function PokemonCard({ pokemon }: PokemonCardProps) {
  const { image, name, types } = pokemon;

  return (
    <View style={pokemonCardStyles.container}>
      {image ? (
        <Image source={{ uri: image }} style={pokemonCardStyles.image} />
      ) : (
        <View style={[pokemonCardStyles.image, pokemonCardStyles.fallback]}>
          <Text style={pokemonCardStyles.fallbackText}>Sem imagem</Text>
        </View>
      )}

      <View style={pokemonCardStyles.info}>
        <Text style={pokemonCardStyles.name}>{name}</Text>
        <Text style={pokemonCardStyles.types}>Tipos: {types.join(", ")}</Text>
      </View>
    </View>
  );
}
