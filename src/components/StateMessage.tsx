import { Text, View } from "react-native";

import { stateMessageStyles } from "../styles/state-message.styles";

type StateMessageProps = {
  title: string;
  message: string;
};

export function StateMessage({ title, message }: StateMessageProps) {
  return (
    <View style={stateMessageStyles.container}>
      <Text style={stateMessageStyles.title}>{title}</Text>
      <Text style={stateMessageStyles.message}>{message}</Text>
    </View>
  );
}
