import { Alert, StyleSheet, View } from "react-native";
import Boton from "../atomos/boton";
import LogoSvg from "../atomos/LogoSvg"; // individual
import HeaderNav from "../moleculas/HeaderNav";
import HeroHeader from "../moleculas/HeroHeader";
import Reloj from "../moleculas/reloj";
import Tel from "../moleculas/tel";
import Ubi from "../moleculas/ubi";
import Trees from "../atomos/trees";
import UN from "../moleculas/UN";

export default function SeccionPrincipal() {
  return (
    <View style={styles.contenedor}>
      <HeaderNav />
      <LogoSvg ancho={290} alto={230} rotacion="0deg" alineacion="center" />
      <Reloj />
      <Tel />
      <Ubi />
      <Trees />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    gap: 24, // Separa automáticamente la imagen, el título y el botón1
    width: "100%",
  },
});
