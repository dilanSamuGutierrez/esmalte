import Nav from "@/components/secciones/Nav";
import HeroExpande from "@/components/secciones/HeroExpande";
import Nosotros from "@/components/secciones/Nosotros";
import ServiciosFranjas from "@/components/secciones/ServiciosFranjas";
import PrimeraCita from "@/components/secciones/PrimeraCita";
import PorQue from "@/components/secciones/PorQue";
import AntesDespues from "@/components/secciones/AntesDespues";
import Equipo from "@/components/secciones/Equipo";
import Planes from "@/components/secciones/Planes";
import Preguntas from "@/components/secciones/Preguntas";
import Cierre from "@/components/secciones/Cierre";

export default function Inicio() {
  return (
    <>
      <Nav />
      <main>
        <HeroExpande />
        <Nosotros />
        <ServiciosFranjas />
        <PrimeraCita />
        <PorQue />
        <AntesDespues />
        <Equipo />
        <Planes />
        <Preguntas />
      </main>
      <Cierre />
    </>
  );
}
