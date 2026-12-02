
export class Imagen {

    static cambiarFondo(contenedor, ruta) {

        const rutaCompleta = new URL(ruta, document.baseURI).href;

        const imagen = new Image();

        imagen.onload = () => {

            contenedor.style.setProperty(
                "--hero-image",
                `url("${rutaCompleta}")`
            );

            contenedor.classList.remove("expandir-fondo");

            void contenedor.offsetWidth;

            contenedor.classList.add("expandir-fondo");
        };

        imagen.onerror = () => {
            console.error("No se pudo cargar la imagen:", rutaCompleta);
        };

        imagen.src = rutaCompleta;
    }

}