import { Text, View } from "react-native";

import { pokedexHeaderStyles } from "../styles/pokedex-header.styles";

export function PokedexHeader() {
  return (
    <View style={pokedexHeaderStyles.container}>
      <Text style={pokedexHeaderStyles.title}>Mini Pokédex</Text>
    </View>
  );
}
