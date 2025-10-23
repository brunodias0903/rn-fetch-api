import { ActivityIndicator, Text, View } from "react-native";

import { loadingViewStyles } from "../styles/loading-view.styles";

export function LoadingView() {
  return (
    <View style={loadingViewStyles.container}>
      <ActivityIndicator size="large" color="#ef5350" />
      <Text style={loadingViewStyles.label}>Carregando pokémons...</Text>
    </View>
  );
}
