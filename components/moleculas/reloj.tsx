import { Image, StyleSheet, Text, View } from "react-native";

export default function RELOJ() {
  return (
    <View style={styles.barra}>
      <Image
        source={require("../../assets/images/reloj.png")}
        style={styles.imagen}
      />
      <Text style={styles.titulo}> 08-00 to 22-00 ,All days of week</Text>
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
  imagen: { width: 20, height: 20 },
  titulo: { fontSize: 17, fontWeight: "bold" },
});
