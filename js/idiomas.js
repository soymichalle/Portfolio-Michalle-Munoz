const CLAVE_IDIOMA = "portfolio_idioma";
let idiomaActual = localStorage.getItem(CLAVE_IDIOMA);
const modalElemento = document.getElementById("modalIdioma");
const modalIdioma = new bootstrap.Modal(modalElemento);
const traducciones = {

    es: {
        inicio: "Inicio",
        proyectos: "Proyectos",
        sobreMi: "Sobre mí",
        contacto: "Contacto",
        profesion: "Ingeniera de sistemas",
        explorar: "EXPLORAR PROYECTO",
        misProyectos: "MIS PROYECTOS",
        descripcionProyecto: "",
        sobreMiHab: "SOBRE MI - HABILIDADES",
        contactame: "CONTÁCTAME"
    },

    en: {
        inicio: "Home",
        proyectos: "Projects",
        sobreMi: "About me",
        contacto: "Contact",
        profesion: "Systems Engineer",
        explorar: "EXPLORE PROJECT",
        misProyectos: "MY PROJECTS",
        descripcionProyecto: "",
        sobreMiHab: "ABOUT ME - HABILITIES",
        contactame: "CONTACT ME"
    }

};

function aplicarIdioma(idioma) {

    idiomaActual = idioma;

    document.dispatchEvent(
        new CustomEvent("idiomaCambiado", {
            detail: { idioma: idiomaActual }
        })
    );

    // Guardar preferencia
    localStorage.setItem(CLAVE_IDIOMA, idioma);

    // Actualizar idioma del documento
    document.documentElement.lang = idioma;

    // Traducir elementos
    document.querySelectorAll("[data-i18n]").forEach(elemento => {

        const clave = elemento.dataset.i18n;

        elemento.textContent = traducciones[idioma][clave];

    });

    // Actualizar botón del navbar
    document.getElementById("btnCambiarIdioma").textContent =
        idioma === "es" ? "🌐 ES" : "🌐 EN";
}

document.querySelectorAll("[data-idioma]").forEach(boton => {

    boton.addEventListener("click", () => {

        const idioma = boton.dataset.idioma;

        aplicarIdioma(idioma);

        modalIdioma.hide();

    });

});

// Primera visita
if (!idiomaActual) {

    modalIdioma.show();

} else {

    aplicarIdioma(idiomaActual);

}

document.getElementById("btnCambiarIdioma").addEventListener("click", () => {
    modalIdioma.show();
});