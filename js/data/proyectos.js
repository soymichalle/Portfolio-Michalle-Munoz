
import { Proyecto } from "../models/Proyecto.js";

export const proyectos = [

    new Proyecto(
        {
            es: "Desarrollo web",
            en: "Web Development"
        },
        "MAYSE S.A.S.",
        "./src/carrousel/mayse_page.png",
        {
            es: "Mucho más que una plantilla: un sitio web con identidad visual propia, construido a partir de los colores, el logo, los servicios y los productos de la empresa. Evoluciona de forma constante con mejoras y nuevas funcionalidades pensadas para cada temporada.",
            en: "Much more than just a template: A website with its own visual identity, built from the colors, logo, services and products of the company. It constantly evolves with improvements and new functionalities designed for each season."
        },
        ["HTML", "CSS", "JavaScript", "Bootstrap"],
        "https://mayse.co"
    ),

    new Proyecto(
        {
            es: "Hackathon | Desarrollo web",
            en: "Hackathon | Web Development"
        },
        "Dulce Capricho",
        "./src/carrousel/dulce_capricho_page.png",
        {
            es: "Landing page creada en equipo durante el Hackathon de Generation para un emprendimiento de cupcakes y postres. Su identidad visual nace de los productos: colores y logo protagonistas para antojar a primera vista y convertir visitas en compras.",
            en: "Landing page created as a team during the Generation Hackathon for a cupcake and dessert venture. Its visual identity is born from the products: Colors and logo protagonists to attract customers at first sight and turn visits into purchases."
        },
        ["HTML", "CSS", "JavaScript", "Bootstrap"],
        "https://nyckveramon-dotcom.github.io/Hackaton-Lading-Page/"
    ),

    new Proyecto(
        {
            es: "Desarrollo Full Stack",
            en: "Full Stack Development"
        },
        "BoronVino",
        "./src/carrousel/boronvino_page.png",
        {
            es: "Tienda en línea full stack construida en equipo, donde todos desarrollamos, rotamos tareas y conocemos cada parte del proyecto. Yo lidero la integración y la revisión del código, sumando gestión de productos, carrito de compras y backend con Java y Spring Boot.",
            en: "Team-built full stack e-commerce, where we all develop, rotate tasks and know every part of the project. I lead the integration and revision of the code, adding product management, shopping cart and backend with Java and Spring Boot."
        },
        ["HTML", "CSS", "JavaScript", "Bootstrap", "Java", "Spring Boot"],
        "https://soymichalle.github.io/FrontEndProyectoFinalEquipo8/index.html"
    ),

    new Proyecto(
        {
            es: "Proyecto individual",
            en: "Individual project"
        },
        "Planificador Web",
        "./src/carrousel/planificador_page.png",
        {
            es: "Proyecto individual para poner orden al caos: organiza tus actividades, gestiona tareas y planifica tus pendientes en una interfaz intuitiva. Tus datos se guardan en el navegador con LocalStorage, así tu lista siempre está lista cuando vuelves.",
            en: "Individual project to bring order to chaos: Organize your activities, manage tasks and plan your tasks in an intuitive interface. Your data is stored in the browser with LocalStorage, so your list is always ready when you return."
        },
        ["HTML", "CSS", "JavaScript", "Bootstrap", "LocalStorage"],
        "https://soymichalle.github.io/Planificador-Tareas/"
    )

];