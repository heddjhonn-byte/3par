import { View, Text, StyleSheet } from "react-native";

type HeroProps = {
  titulo: string;
  subtitulo: string;
};

export default function HeroHeader({ titulo, subtitulo }: HeroProps) {
  return (
    <View style={styles.caja}>
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.subtitulo}>{subtitulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  caja: { gap: 8 },
  titulo: { color: "#FFFFFF", fontSize: 30, fontWeight: "bold" },
  subtitulo: { color: "#A0A0A0", fontSize: 16 },
});
