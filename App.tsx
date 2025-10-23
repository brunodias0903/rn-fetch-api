import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

import { LoadingView } from "./src/components/LoadingView";
import { PokedexHeader } from "./src/components/PokedexHeader";
import { PokemonList } from "./src/components/PokemonList";
import { StateMessage } from "./src/components/StateMessage";
import { usePokeApi } from "./src/hooks/use-poke-api";
import { appStyles } from "./src/styles/app.styles";

export default function App() {
  const { pokemons, isLoading, errorMessage, reload } = usePokeApi();
  const hasData = pokemons.length > 0;
  const showLoading = isLoading && !hasData;
  const isRefreshing = isLoading && hasData;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={appStyles.container}>
        <StatusBar style="light" />

        <PokedexHeader />

        {showLoading && <LoadingView />}

        {!showLoading && errorMessage && (
          <StateMessage title="Ops!" message={errorMessage} />
        )}

        {!showLoading && !errorMessage && (
          <PokemonList
            pokemons={pokemons}
            refreshing={isRefreshing}
            onRefresh={reload}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
