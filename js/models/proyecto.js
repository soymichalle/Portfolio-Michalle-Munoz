
export class Proyecto {

    constructor(categoria, titulo, imagen, descripcion, tecnologias, link) {
        this.categoria = categoria;
        this.titulo = titulo;
        this.imagen = imagen;
        this.descripcion = descripcion;
        this.tecnologias = tecnologias;
        this.link = link;
    }

    obtenerCategoria(idioma) {
        return this.categoria[idioma];
    }

    obtenerDescripcion(idioma) {
        return this.descripcion[idioma];
    }

}