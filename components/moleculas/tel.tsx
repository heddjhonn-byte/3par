import { Image, StyleSheet, Text, View } from "react-native";

export default function TEL() {
  return (
    <View style={styles.barra}>
      <Image
        source={require("../../assets/images/tel.png")}
        style={styles.imagen}
      />
      <Text style={styles.titulo}>1800-420-8400</Text>
      <View style={{ width: 30 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  barra: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },
  imagen: { width: 30, height: 30 },
  titulo: { fontSize: 20, fontWeight: "bold" },
});
