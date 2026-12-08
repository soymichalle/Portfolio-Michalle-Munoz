import { proyectos } from "./data/proyectos.js";
import { CarruselProyectos } from "./components/carruselProyectos.js";
import { ScratchCard } from "./components/raspaGana.js";
import "./utils/botonVolverArriba.js";

// * Inicializar
document.addEventListener("DOMContentLoaded", () => {

    // * Carrusel de proyectos
    new CarruselProyectos(proyectos);

    // * Efecto Raspa y Gana
    new ScratchCard("#rasparContainer");

});