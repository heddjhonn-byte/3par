import { StyleSheet, View } from "react-native";
import SeccionPrincipal from "../organismos/SeccionPrincipal";

export default function PlantillaPrincipal() {
  return (
    <View style={styles.pantalla}>
      <SeccionPrincipal />
    </View>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: "#f8f8f8",
    padding: 24,
    justifyContent: "flex-end",
    paddingBottom: 50,
  },
});
