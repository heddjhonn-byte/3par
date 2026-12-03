import { Pressable, Text, StyleSheet } from "react-native";

type BotonProps = {
  texto: string;
  onPress: () => void;
};

export default function Boton({ texto, onPress }: BotonProps) {
  return (
    <Pressable style={styles.boton} onPress={onPress}>
      <Text style={styles.texto}>{texto}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  boton: {
    backgroundColor: "#5F52FF",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  texto: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
});
