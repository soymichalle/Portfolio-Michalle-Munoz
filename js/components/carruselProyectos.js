import { Imagen } from "../utils/imagenes.js";

export class CarruselProyectos {

    constructor(proyectos) {

        this.proyectos = proyectos;
        this.proyectoActual = 0;

        // Elementos del DOM
        this.proyectoCategoria = document.querySelector("#proyecto-categoria");
        this.hero = document.querySelector("#proyectos");
        this.proyectoTitulo = document.querySelector("#proyecto-titulo");
        this.proyectoDescripcion = document.querySelector("#proyecto-descripcion");
        this.proyectoTecnologias = document.querySelector(".tecnologias");
        this.proyectoLink = document.querySelector("#proyecto-link");

        this.proyectoCarousel = document.querySelector(".proyecto-carousel");

        this.btnPrev = document.querySelector("#proyecto-prev");
        this.btnNext = document.querySelector("#proyecto-next");

        this.inicializar();
        
        document.addEventListener("idiomaCambiado", () => {
            this.actualizarIdioma();
        });
    }

    // Inicializar componente
    inicializar() {

        this.btnNext.addEventListener("click", () => this.siguiente());

        this.btnPrev.addEventListener("click", () => this.anterior());

        this.proyectoCarousel.addEventListener("click", (event) => {
            this.seleccionarProyecto(event);
        });

        this.mostrarProyecto();
    }

    // Mostrar información del proyecto
    mostrarProyecto() {

        const proyecto = this.proyectos[this.proyectoActual];

        const idioma = window.idiomaActual || "es";

        this.proyectoCategoria.textContent = proyecto.obtenerCategoria(idioma);

        this.proyectoTitulo.textContent = proyecto.titulo;

        this.proyectoDescripcion.textContent = proyecto.obtenerDescripcion(idioma);

        this.mostrarTecnologias(proyecto.tecnologias);

        this.mostrarBoton(proyecto);

        this.actualizarTarjetas();

        Imagen.cambiarFondo(this.hero, proyecto.imagen);
    }

    // Mostrar tecnologías
    mostrarTecnologias(tecnologias) {

        this.proyectoTecnologias.innerHTML = "";

        tecnologias.forEach(tecnologia => {

            const etiqueta = document.createElement("span");

            etiqueta.textContent = tecnologia;

            this.proyectoTecnologias.appendChild(etiqueta);
        });
    }

    // Actualizar enlace
    mostrarBoton(proyecto) {

        this.proyectoLink.href = proyecto.link;

        this.proyectoLink.target = "_blank";

        this.proyectoLink.rel = "noopener noreferrer";
    }

    // Actualizar tarjeta activa
    actualizarTarjetas() {

        const tarjetas = this.proyectoCarousel.querySelectorAll(".proyecto-card");

        tarjetas.forEach((card, i) => {

            card.classList.toggle("active", i === 0);

        });
    }

    // Siguiente proyecto
    siguiente() {

        this.proyectoActual = (this.proyectoActual + 1) % this.proyectos.length;

        this.proyectoCarousel.appendChild(
            this.proyectoCarousel.firstElementChild
        );

        this.mostrarProyecto();
    }

    // Proyecto anterior
    anterior() {

        this.proyectoActual = (
            this.proyectoActual - 1 + this.proyectos.length
        ) % this.proyectos.length;

        this.proyectoCarousel.prepend(
            this.proyectoCarousel.lastElementChild
        );

        this.mostrarProyecto();
    }

    // Seleccionar proyecto con clic
    seleccionarProyecto(event) {

        const tarjeta = event.target.closest(".proyecto-card");

        if (!tarjeta) return;

        const indice = Number(tarjeta.dataset.proyecto);

        const desplazamiento = (
            indice - this.proyectoActual + this.proyectos.length
        ) % this.proyectos.length;

        for (let i = 0; i < desplazamiento; i++) {

            this.proyectoCarousel.appendChild(
                this.proyectoCarousel.firstElementChild
            );
        }

        this.proyectoActual = indice;

        this.mostrarProyecto();
    }

    // Actualizar contenido al cambiar idioma
    actualizarIdioma() {

        this.mostrarProyecto();
    }

}