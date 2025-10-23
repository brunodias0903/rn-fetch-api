import { StyleSheet } from "react-native";

export const pokemonCardStyles = StyleSheet.create({
  container: {
    backgroundColor: "#1f1f1f",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 4,
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#2a2a2a",
  },
  fallback: {
    alignItems: "center",
    justifyContent: "center",
  },
  fallbackText: {
    color: "#888",
    fontSize: 12,
  },
  info: {
    marginLeft: 16,
  },
  name: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    textTransform: "capitalize",
  },
  types: {
    color: "#ccc",
    marginTop: 4,
    textTransform: "capitalize",
  },
});
