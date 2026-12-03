import { Image, StyleSheet, Text, View } from "react-native";

export default function UBI() {
  return (
    <View style={styles.barra}>
      <Image
        source={require("../../assets/images/ubi.png")}
        style={styles.imagen}
      />
      <Text style={styles.titulo}>Connaught Place, Delhi, 110001</Text>
      <View style={{ width: 15 }} />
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
  imagen: { width: 20, height: 30 },
  titulo: { fontSize: 15, fontWeight: "bold" },
});
