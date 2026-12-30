export const portfolioData = {
  personalInfo: {
    name: "Edvin Leonel Cujcuj Ejcalón",
    firstName: "Edvin",
    lastName: "Cujcuj",
    title: "Desarrollo de Software Full-Stack",
    phrase: "Primero resuelve el problema, luego escribe el código.",
    phraseAuthor: "John Johnson",
    shortBio: "Me especializo en diseñar y construir Software Revolucionario, con un enfoque en la experiencia del usuario y la eficiencia del código. Mi objetivo es crear aplicaciones que no solo sean funcionales, sino también visualmente impactantes y altamente interactivas.",
    detailedBio: "Soy un estudiante con muchas ganas de aprender y crecer en el mundo del desarrollo de Software.",
    status: "Disponible",
    email: "edvincuej9@gmail.com",
    phone: "+502 33381140",
    whatsapp: "https://wa.me/50233381140",
    location: "Guatemala",
    profileImage: "/foto.jpeg",
    github: "https://github.com/leoCujcuj",
    linkedin: "https://www.linkedin.com/in/edvin-leonel-cujcuj-ejcalón-42852241a/",
    cv: "/CV.pdf",
    computrabajo: "https://computrabajo.com",
    yearsCoding: "2+ Años Aprendiendo y Creando",
    currentFocus: "Perfeccionando arquitecturas React/Next.js y micro-interacciones avanzadas en CSS."
  },
  skills: {
    categories: [
      {
        id: "frontend",
        title: "Frontend Core",
        items: [
          { name: "React.js" },
          { name: "TypeScript" },
          { name: "JavaScript / ES6+" },
          { name: "HTML5" },
          { name: "CSS3" },
          { name: "Tailwind CSS v4" }
        ]
      },
      {
        id: "backend",
        title: "Backend & Bases de Datos",
        items: [
          { name: "Node.js / Express" },
          { name: "NestJS" },
          { name: "Prisma ORM" },
          { name: "SQL (MySQL/PostgreSQL)" },
          { name: "MongoDB" },
          { name: "Java / Spring Boot" },
          { name: "C# / .Net" }
        ]
      },
      {
        id: "tools",
        title: "Herramientas",
        items: [
          { name: "Git & GitHub" },
          { name: "Docker & Contenedores" },
          { name: "Playwright / Jest" },
          { name: "Figma (UI/UX Design)" },
          { name: "Vite" },
          { name: "Redux" },
          { name: "Postman" },
          { name: "Jira" },
          { name: "Visual Studio Code" }
        ]
      }
    ]
  },
  resume: {
    education: [
      {
        title: "Perito en Computación",
        institution: "Centro Educativo Kinal",
        period: "2024 - 2026",
        description: "Enfoque en programación orientada a objetos, bases de datos, estructuras de datos y metodologías ágiles de desarrollo de software."
      },
      {
        title: "Certificación Cisco IT Essentials",
        institution: "Cisco Networking Academy",
        period: "2024",
        description: "Certificación en conceptos fundamentales de hardware y software de computadoras, ensamblaje, mantenimiento preventivo, redes y seguridad informática.",
        certificateUrl: "/IT_Essentials_certificate_edvin_cujcuj.pdf",
        download: true
      },
      {
        title: "Certificado en Power BI y Análisis de Datos",
        institution: "EcoCredGT",
        period: "2026",
        description: "Curso sobre visualización de datos, creación de dashboards interactivos y análisis de grandes volúmenes de información utilizando Power BI.",
        certificateUrl: "https://view.pok.tech/c/a7f32dbd-7e31-4402-b87e-8cf8f95ffe92"
      },
    ],
    experience: [
      {
        title: "Desarrollador jr (Pre-Prácticas Profesionales)",
        company: "Great Place to Develop",
        period: "Octubre 2025 - Noviembre 2025 · 200 hrs",
        description: "Apoyo en desarrollo de Software Frontend y Backend Jr, integración de servicios web y consumo de APIs RESTful en entorno ágil."
      },{
        title: "Desarrollador Full Stack Jr (Prácticas Profesionales)",
        company: "Great Place to Develop",
        period: "Agosto 2026 - Octubre 2026 · 400 hrs",
        description: "Desarrollo de GPD Pagos, plataforma empresarial (B2B/FinTech) en arquitectura monorepo modular. Implementación de módulos clave como Cotizador de proyectos (con IA cualitativa - Claude), Gestión de colaboradores y perfiles, y Proyecciones financieras. Backend con NestJS, Prisma ORM y PostgreSQL; Frontend con React, TypeScript y TanStack Query; reportes con Puppeteer-Core/ExcelJS y pruebas automatizadas con Jest y Playwright."
      },
    ]
  },
  projects: [
    {
      id: "gpd-pagos",
      title: "GPD Pagos — Plataforma Empresarial & IA",
      description: "Plataforma empresarial (B2B / FinTech interna) para el cálculo de nóminas multilaborales, proyecciones financieras y cotización determinística de proyectos de software en consultoría técnica. Integra modelos de lenguaje (Anthropic Claude) bajo estrictas políticas de gobernanza donde la IA asiste en redacción e interpretación cualitativa con acceso vetado a cifras reales, delegando el cálculo numérico a motores matemáticos puros e inmutables. Arquitectura monorepo modular desacoplada en Core Contractual, API Backend y Single Page Application.",
      skillsLearned: ["TypeScript (Strict)", "NestJS", "Prisma ORM", "PostgreSQL", "React", "TanStack Query", "Anthropic Claude", "Puppeteer-Core", "Playwright & Jest", "Docker & Azure"],
      repoUrl: "",
      demoUrl: "",
      displayed: false,
      images: {
        ui1: "/projects/gpd-pagos/gpd-pagos-cotizador.jpg",
        ui2: "/projects/gpd-pagos/gpd-pagos-proyecciones.jpg",
        ui3: "/projects/gpd-pagos/gpd-pagos-movil.png",
        ui4: "/projects/gpd-pagos/gpd-pagos-colaboradores.jpg",
        ui3Vertical: "/projects/gpd-pagos/gpd-pagos-movil.png"
      }
    },
    {
      id: "restaurante",
      title: "Restaurant-Management-System",
      description: "Un sistema de gestión para restaurantes con funcionalidades de reserva, gestión de menú y control de inventario.",
      skillsLearned: ["Desarrollo de aplicaciones web con React", "Integración de APIs RESTful", "React-Native", "Diseño responsivo con Tailwind CSS"],
      repoUrl: "https://github.com/leoCujcuj/Restaurant-Management-System.git",
      demoUrl: "",
      displayed: false,
      images: {
        ui1: "https://res.cloudinary.com/dscti2jte/image/upload/v1782596181/Captura_de_pantalla_2026-06-27_153314_m6lo1w.png",
        ui2: "https://res.cloudinary.com/dscti2jte/image/upload/v1782596181/Captura_de_pantalla_2026-06-27_153327_ssaain.png",
        ui3: "https://res.cloudinary.com/dscti2jte/image/upload/v1782600931/WhatsApp_Image_2026-06-27_at_4.53.53_PM_kypnw1.jpg",
        ui3Vertical: "https://res.cloudinary.com/dscti2jte/image/upload/v1782600931/WhatsApp_Image_2026-06-27_at_4.53.53_PM_kypnw1.jpg"
      }
    },{
      id: "Tienda",
      title: "Tienda Online",
      description: "Un sistema de gestión para tiendas con funcionalidades de inventario, ventas y gestión de clientes.",
      skillsLearned: ["Desarrollo con C#", "Integración de APIs RESTful", "ASP.NET Core", "Diseño con bootstrap"],
      repoUrl: "https://github.com/leoCujcuj/Tienda.git",
      demoUrl: "",
      displayed: false,
      images: {
        ui1: "https://res.cloudinary.com/dscti2jte/image/upload/v1782603505/Captura_de_pantalla_2026-06-27_173557_jkx96f.png",
        ui2: "https://res.cloudinary.com/dscti2jte/image/upload/v1782603504/Captura_de_pantalla_2026-06-27_172800_unkqaq.png",
        ui3: "",
        ui3Vertical: ""
      }
    },{
      id: "IADJ",
      title: "Gemini Radio - YouTube Music DJ",
      description: "Este proyecto es un orquestador e interfaz interactiva para un DJ de radio impulsado por Inteligencia Artificial (Gemini a través de OpenRouter) y síntesis de voz (ElevenLabs). Te permite reproducir música de YouTube Music, interactuar con un DJ por texto o voz, gestionar listas de reproducción, cola de reproducción, historial y me gustas/no me gustas en tiempo real.",
      skillsLearned: ["React", "Inteligencia Artificial", "Síntesis de Voz", "Integración de APIs RESTful", "Node.Js"],
      repoUrl: "https://github.com/leoCujcuj/IADJ.git",
      demoUrl: "",
      displayed: false,
      images: {
        ui1: "https://res.cloudinary.com/dscti2jte/image/upload/v1782604690/Captura_de_pantalla_2026-06-27_175741_fmr23k.png",
        ui2: "https://res.cloudinary.com/dscti2jte/image/upload/v1782604690/Captura_de_pantalla_2026-06-27_175804_cyoref.png",
        ui3: "",
        ui3Vertical: ""
      }
    },{
      id: "ciudad-activa",
      title: "Ciudad Activa / Gestión Urbana",
      description: "Sistema web para reportes ciudadanos y gestión operativa municipal. Permite geolocalizar incidencias, adjuntar evidencias y gestionar estados. Desarrollado con React, TypeScript, Node.js, Express y PostgreSQL + PostGIS para datos geoespaciales. Integra Docker, JWT para autenticación por roles, Cloudinary para imágenes y la API de Gemini (IA) para análisis asistido.",
      skillsLearned: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL + PostGIS", "Docker", "JWT", "Cloudinary", "Gemini API (IA)"],
      repoUrl: "https://github.com/smolina-2021528/GestionUrbana.git",
      demoUrl: "",
      displayed: false,
      images: {
        ui1: "https://res.cloudinary.com/dscti2jte/image/upload/v1786982869/Captura_de_pantalla_2026-08-17_100744_d0aynt.png",
        ui2: "https://res.cloudinary.com/dscti2jte/image/upload/v1786983576/Captura_de_pantalla_2026-08-17_101934_lkgf7b.png",
        ui3: "",
        ui3Vertical: ""
      }
    },{
      id: "coreerp",
      title: "CoreERP",
      status: "En Desarrollo",
      description: "Sistema ERP orientado a la gestión empresarial integral bajo una arquitectura de microservicios. Construido con C# / .NET 11, ASP.NET Core Web API, Entity Framework Core 11, SQL Server 2022, ASP.NET Core MVC y Docker Compose (despliegue multi-etapa con wait-for-it.sh y variables de entorno). Actualmente cuenta con UsuariosAPI (autenticación JWT, gestión de usuarios y roles) implementado y los demás servicios independientes estructurados en la solución.",
      modules: [
        { name: "UsuariosAPI", desc: "Autenticación JWT, gestión de usuarios y roles", done: true },
        { name: "ClientesAPI", desc: "Gestión de clientes", done: false },
        { name: "ProveedoresAPI", desc: "Gestión de proveedores", done: false },
        { name: "ProductosAPI", desc: "Catálogo y administración de productos", done: false },
        { name: "InventariosAPI", desc: "Control de existencias e inventario", done: false },
        { name: "ComprasAPI", desc: "Órdenes y gestión de compras", done: false },
        { name: "VentasAPI", desc: "Procesamiento de ventas y transacciones", done: false },
        { name: "SucursalesAPI", desc: "Administración de sucursales", done: false },
        { name: "ReportesAPI", desc: "Reportería y métricas", done: false },
        { name: "WebApp", desc: "Interfaz web en ASP.NET Core MVC", done: false }
      ],
      skillsLearned: ["C# / .NET 11", "ASP.NET Core Web API", "ASP.NET Core Identity", "JWT Bearer", "Entity Framework Core 11", "SQL Server 2022", "ASP.NET Core MVC", "Swagger / OpenAPI", "Docker Compose"],
      repoUrl: "https://github.com/leoCujcuj/CoreERP",
      demoUrl: "",
      displayed: false,
      images: {
        ui1: "",
        ui2: "",
        ui3: "",
        ui3Vertical: ""
      }
    }
  ]
};
