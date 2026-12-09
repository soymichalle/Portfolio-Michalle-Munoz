const CLAVE_IDIOMA = "portfolio_idioma";

let idiomaActual = localStorage.getItem(CLAVE_IDIOMA) || null;

const modalElemento = document.getElementById("modalIdioma");
const modalIdioma = new bootstrap.Modal(modalElemento);

const traducciones = {

    es: {

        // * NAVBAR
        inicio: "Inicio",
        proyectos: "Proyectos",
        sobreMi: "Sobre mí",
        contacto: "Contacto",

        // * PRESENTACIÓN
        portafolio: "Portafolio - 2026",
        profesion: "Ingeniera de sistemas",
        instruccionRaspar: "Desliza el dedo o pasa el cursor para descubrir el contenido",

        // * PROYECTOS
        misProyectos: "MIS PROYECTOS",
        explorar: "EXPLORAR PROYECTO",
        categoriaWeb: "DESARROLLO WEB",
        anterior: "Proyecto anterior",
        siguiente: "Proyecto siguiente",

        // * SOBRE MÍ
        sobreMiHab: "SOBRE MÍ - HABILIDADES",
        descripcionSobreMi: "Soy Ingeniera de Sistemas con experiencia en desarrollo de aplicaciones web, automatización de procesos, soporte de soluciones tecnológicas y análisis de requerimientos. Me interesa conectar la tecnología con las necesidades reales de las personas y las organizaciones, creando soluciones funcionales, eficientes y sostenibles. Combino el pensamiento analítico con la creatividad, la capacidad de adaptación y el aprendizaje continuo para transformar ideas en soluciones digitales.",

        // * EDUCACIÓN Y HABILIDADES
        educacion: "Educación",
        descripcionEducacion: "Ingeniera de Sistemas de la Universidad Libre. Complementé mi formación con un diplomado en Inteligencia Artificial en la Universidad Autónoma de Querétaro y formación en fundamentos de programación con Python. Actualmente continúo fortaleciendo mis conocimientos mediante un bootcamp de desarrollo Full Stack con Java en Generation.",
        habilidades: "Habilidades",
        habilidad1: "Web application development and maintenance",
        habilidad2: "Process automation and Python scripting",
        habilidad3: "Requirements analysis and technical documentation",
        habilidad4: "Technical support and incident troubleshooting",
        habilidad5: "Database management and validation",
        habilidad6: "Functional testing and quality assurance",
        habilidad7: "Infrastructure monitoring and environment management",
        habilidad8: "Communication and collaborative teamwork",

        // * HERRAMIENTAS
        herramientas: "Herramientas",
        nivelIntermedio: "Intermedio",
        nivelBasico: "Básico-intermedio",

        pythonDesc: "Automatización de tareas, scripting, procesamiento de información y desarrollo de aplicaciones.",
        phpDesc: "Desarrollo y mantenimiento de aplicaciones web, módulos y reportes.",
        javascriptDesc: "Desarrollo frontend, manipulación del DOM, consumo de APIs y almacenamiento local.",
        htmlDesc: "Estructuración semántica de páginas web y construcción de interfaces.",
        cssDesc: "Diseño de interfaces, estilos personalizados, Flexbox, Grid y diseño adaptable.",
        sqlDesc: "Consultas SQL, validación de información y gestión de bases de datos relacionales.",
        dockerDesc: "Creación y administración de entornos de prueba y ejecución de aplicaciones.",
        bootstrapDesc: "Construcción de interfaces adaptables, componentes y sistemas de diseño.",
        jqueryDesc: "Manipulación del DOM, eventos e interactividad en aplicaciones web.",

        // * CONTACTO
        contactame: "CONTÁCTAME",
        formulario: "Formulario",
        deContacto: "de contacto",
        bienvenidaContacto: "¡Qué bueno tenerte por aquí!",
        invitacionContacto: "Cuéntame qué tienes en mente. Me encantará conocer tu idea, proyecto o propuesta.",
        nombre: "¿Cómo te llamas?",
        nombrePlaceholder: "Tu nombre completo",
        empresa: "Empresa u organización",
        opcional: "(opcional)",
        empresaPlaceholder: "¿Desde dónde me escribes?",
        correo: "¿A qué correo puedo escribirte?",
        telefono: "Número de contacto",
        mensaje: "Cuéntame, ¿qué tienes en mente?",
        mensajePlaceholder: "¿Tienes una idea, un proyecto, una propuesta o simplemente quieres conversar? Te leo.",
        privacidad: "Tus datos serán utilizados únicamente para responder a tu mensaje.",
        aceptaContacto: "Acepto ser contactado a través de alguno de los medios que he proporcionado.",
        hablar: "¡Hablemos!",
        colombia: "Colombia",
        estadosUnidos: "Estados Unidos",
        mexico: "México",
        espana: "España",
        argentina: "Argentina",
        chile: "Chile",
        peru: "Perú",
        ecuador: "Ecuador",

        // * REFERENCIAS
        referenciaTexto: "Experiencia trabajando conmigo",
        nombreReferencia: "Nombre",
        cargoReferencia: "Cargo",

        // * MODAL
        bienvenida: "¡Bienvenido!",
        seleccionarIdioma: "Selecciona tu idioma preferido",
        espanol: "Español",
        ingles: "Inglés",
        cambiarIdioma: "Cambiar idioma",

        // * FOOTER
        volverArriba: "Volver arriba"
    },

    en: {
        // * NAVBAR
        inicio: "Home",
        proyectos: "Projects",
        sobreMi: "About me",
        contacto: "Contact",

        // * PRESENTACIÓN
        portafolio: "Portfolio - 2026",
        profesion: "Systems Engineer",
        instruccionRaspar: "Swipe or hover over the card to reveal its content",

        // * PROYECTOS
        misProyectos: "MY PROJECTS",
        explorar: "EXPLORE PROJECT",
        categoriaWeb: "WEB DEVELOPMENT",
        anterior: "Previous project",
        siguiente: "Next project",

        // * ABOUT ME
        sobreMiHab: "ABOUT ME - SKILLS",
        descripcionSobreMi: "I am a Systems Engineer with experience in web application development, process automation, technical support, and requirements analysis. I am passionate about connecting technology with the real needs of people and organizations by creating functional, efficient, and sustainable solutions. I combine analytical thinking with creativity, adaptability, and continuous learning to turn ideas into digital solutions.",

        // * EDUCATION AND SKILLS
        educacion: "Education",
        descripcionEducacion: "Systems Engineer from Universidad Libre. I complemented my academic background with a diploma in Artificial Intelligence from Universidad Autónoma de Querétaro and training in Python programming fundamentals. I am currently expanding my knowledge through a Full Stack Java development bootcamp at Generation.",
        habilidades: "Skills",
        habilidad1: "Desarrollo y mantenimiento de aplicaciones web",
        habilidad2: "Automatización de procesos y scripting con Python",
        habilidad3: "Análisis de requerimientos y documentación técnica",
        habilidad4: "Soporte técnico y diagnóstico de incidencias",
        habilidad5: "Gestión y validación de bases de datos",
        habilidad6: "Pruebas funcionales y aseguramiento de calidad",
        habilidad7: "Monitoreo de infraestructura y gestión de entornos",
        habilidad8: "Comunicación y trabajo colaborativo",

        // * TOOLS
        herramientas: "Tools",
        nivelIntermedio: "Intermediate",
        nivelBasico: "Basic-intermediate",

        pythonDesc: "Task automation, scripting, information processing, and application development.",
        phpDesc: "Development and maintenance of web applications, modules, and reports.",
        javascriptDesc: "Frontend development, DOM manipulation, API integration, and local storage.",
        htmlDesc: "Semantic web page structure and interface development.",
        cssDesc: "Interface design, custom styling, Flexbox, Grid, and responsive design.",
        sqlDesc: "SQL queries, information validation, and relational database management.",
        dockerDesc: "Creation and management of testing environments and application execution.",
        bootstrapDesc: "Development of responsive interfaces, components, and design systems.",
        jqueryDesc: "DOM manipulation, events, and interactivity in web applications.",

        // * CONTACT
        contactame: "CONTACT ME",
        formulario: "Contact",
        deContacto: "form",
        bienvenidaContacto: "It's great to have you here!",
        invitacionContacto: "Tell me what's on your mind. I'd love to hear about your idea, project, or proposal.",
        nombre: "What's your name?",
        nombrePlaceholder: "Your full name",
        empresa: "Company or organization",
        opcional: "(optional)",
        empresaPlaceholder: "Where are you writing from?",
        correo: "What's your email address?",
        telefono: "Contact number",
        mensaje: "Tell me, what's on your mind?",
        mensajePlaceholder: "Do you have an idea, project, proposal, or simply want to chat? I'm listening.",
        privacidad: "Your information will only be used to respond to your message.",
        aceptaContacto: "I agree to be contacted through one of the methods I have provided.",
        hablar: "Let's talk!",
        colombia: "Colombia",
        estadosUnidos: "United States",
        mexico: "Mexico",
        espana: "Spain",
        argentina: "Argentina",
        chile: "Chile",
        peru: "Peru",
        ecuador: "Ecuador",

        // * REFERENCES
        referenciaTexto: "Experience working with me",
        nombreReferencia: "Name",
        cargoReferencia: "Position",

        // * MODAL
        bienvenida: "Welcome!",
        seleccionarIdioma: "Select your preferred language",
        espanol: "Spanish",
        ingles: "English",
        cambiarIdioma: "Change language",

        // * FOOTER
        volverArriba: "Back to top"
    }

};

// * Función para traducir contenido y atributos HTML
function aplicarIdioma(idioma) {

    if (!traducciones[idioma]) return;

    idiomaActual = idioma;
    window.idiomaActual = idioma;

    // Guardar preferencia
    localStorage.setItem(CLAVE_IDIOMA, idioma);

    // Actualizar idioma del documento
    document.documentElement.lang = idioma;

    // Traducir elementos
    document.querySelectorAll("[data-i18n]").forEach(elemento => {

        const clave = elemento.dataset.i18n;
        const traduccion = traducciones[idioma][clave];

        elemento.textContent = traducciones[idioma][clave];

        if (traduccion !== undefined) {
            elemento.textContent = traduccion;
        } else {
            console.warn(
                `Traducción faltante: "${clave}" para el idioma "${idioma}"`
            );
        }

    });

    // Traducir atributos: placeholders, alt, aria-label, title
    document.querySelectorAll("[data-i18n-placeholder], [data-i18n-alt], [data-i18n-aria], [data-i18n-title]").forEach(elemento => {

        const atributos = {
            placeholder: "placeholder",
            alt: "alt",
            aria: "aria-label",
            title: "title"
        };

        Object.entries(atributos).forEach(([tipo, atributo]) => {

            const clave = elemento.dataset[`i18n${tipo.charAt(0).toUpperCase()}${tipo.slice(1)}`];

            if (clave && traducciones[idioma][clave] !== undefined) {
                elemento.setAttribute(atributo, traducciones[idioma][clave]);
            }

        });

    });

    // Botón de idioma
    const botonIdioma = document.getElementById("btnCambiarIdioma");

    if (botonIdioma) {
        botonIdioma.textContent = idioma === "es" ? "🌐 ES" : "🌐 EN";
    }

    // Notificar a los demás módulos
    document.dispatchEvent(
        new CustomEvent("idiomaCambiado", {
            detail: { idioma }
        })
    );

}

// Selección desde el modal
document.querySelectorAll("[data-idioma]").forEach(boton => {

    boton.addEventListener("click", () => {

        aplicarIdioma(boton.dataset.idioma);

        modalIdioma.hide();

    });

});

// Primera visita o idioma guardado
if (idiomaActual && traducciones[idiomaActual]) {

    aplicarIdioma(idiomaActual);

} else {

    modalIdioma.show();

}

// Cambiar idioma desde el footer
document.getElementById("btnCambiarIdioma").addEventListener("click", () => {

    modalIdioma.show();

});