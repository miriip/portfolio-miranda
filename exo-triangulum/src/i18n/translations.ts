// Todos los textos del sitio, por idioma.
// Para sumar un idioma: agregalo en "languages" y copiá uno de los bloques de abajo traducido.
export const languages = [
    { code: 'es', name: 'Español' },
    { code: 'en', name: 'English' },
    { code: 'pt', name: 'Português' },
    { code: 'zh', name: '中文' },
    { code: 'ko', name: '한국어' },
] as const;

export type Language = (typeof languages)[number]['code'];

const es = {
    meta: {
        title: "Miranda Julieta Guerra | Desarrollo de software & Data/BI",
        description: "Portfolio de Miranda Julieta Guerra, Analista Programadora y estudiante avanzada de Ingeniería en Informática (UNAJ). Desarrollo de software, datos y Business Intelligence.",
    },
    nav: {
        about: "Sobre mí",
        experience: "Experiencia",
        projects: "Proyectos",
        certifications: "Certificaciones",
        contact: "Contacto",
        openMenu: "Abrir menú",
        closeMenu: "Cerrar menú",
        language: "Idioma",
        lightMode: "Modo claro",
        darkMode: "Modo oscuro",
    },
    hero: {
        greeting: "Hola, soy",
        role: "Analista Programadora",
        focus: ["Desarrollo de software", "Data / BI"],
        studies: "Estudiante avanzada de Ingeniería en Informática",
        projectsButton: "Ver Proyectos",
        contactButton: "Contactar",
        scrollDown: "Ir a Sobre mí",
    },
    about: {
        title: ["Sobre", "Mí"],
        paragraphs: [
            "Soy Analista Programadora y estudiante avanzada de Ingeniería en Informática (UNAJ). Tengo base en desarrollo de software y me estoy especializando en datos y Business Intelligence.",
            "Participé en el desarrollo de aplicaciones full stack, trabajando en backend, frontend y diseño de bases de datos, casi siempre en equipo. Me interesa entender cómo se construye un sistema y también qué se puede aprender de los datos que genera.",
            "Busco una pasantía o un puesto junior part-time en datos, BI o desarrollo, donde pueda aportar lo que sé y seguir aprendiendo.",
        ],
        stackTitle: "Mi Stack Técnico",
        groups: {
            development: "Desarrollo",
            data: "Datos & BI",
            databases: "Bases de datos",
            tools: "Arquitectura & herramientas",
        },
        skills: {
            statistics: "Estadística aplicada",
            microservices: "Microservicios",
            generativeAi: "IA generativa",
        },
    },
    experience: {
        title: ["Experiencia y", "Formación"],
        crisalis: {
            title: "Bootcamp Crisalis, 9.ª edición",
            place: "Finnegans",
            period: "Nov. 2026 - Actualidad",
            description: "Programa intensivo de desarrollo de software empresarial. Trabajo con Python, SQL y CSS, modelado de procesos de negocio con BPMN, integración de herramientas de inteligencia artificial y resolución de desafíos en equipo con Design Thinking.",
            tags: ["Python", "SQL", "BPMN", "IA", "Design Thinking"],
        },
        scholarship: {
            title: "Programa de Becas Universitarias",
            place: "Fundación Pampa Energía y Fundación Pescar",
            period: "2026",
            description: "Becaria seleccionada. Formación en comunicación efectiva, trabajo en equipo, liderazgo, organización y preparación para el ámbito profesional.",
            tags: ["Comunicación", "Trabajo en equipo", "Liderazgo"],
        },
        analyst: {
            title: "Analista Programadora",
            place: "Universidad Nacional Arturo Jauretche (UNAJ)",
            period: "2023 - 2026",
            description: "Título intermedio de Ingeniería en Informática. Programación, algoritmos y estructuras de datos, bases de datos, ingeniería de software, sistemas operativos y redes.",
            tags: [] as string[],
        },
        engineering: {
            title: "Ingeniería en Informática",
            place: "Universidad Nacional Arturo Jauretche (UNAJ)",
            period: "2023 - Actualidad",
            description: "Carrera en curso, etapa avanzada, con orientación hacia Data Analytics, Business Intelligence y Product Analytics.",
            tags: [] as string[],
        },
    },
    projects: {
        title: ["Proyectos", "Destacados"],
        intro: "Aplicaciones web y móviles, desde el diseño de la base de datos hasta la interfaz, la mayoría desarrolladas en equipo durante mi formación.",
        inProgress: "En desarrollo",
        live: "Ver sitio",
        code: "Ver Código",
        aiTag: "IA",
        more: "Ver más proyectos en GitHub",
        petbridge: {
            title: "PetBridge",
            subtitle: "Plataforma híbrida para mascotas perdidas",
            description: "Aplicación para reunir mascotas perdidas con sus familias, adaptable a Android y web. Permite publicar mascotas perdidas o encontradas, reportar avistamientos y buscar refugios y veterinarias cercanas en un mapa, con autenticación, almacenamiento de datos y carga de fotos. Proyecto académico en equipo que también tiene versiones web y Android nativa en Kotlin y Jetpack Compose.",
        },
        soundlist: {
            title: "SoundList",
            subtitle: "Plataforma Social Distribuida (Microservicios)",
            description: "Red social para reseñar canciones y álbumes, con integración de Spotify y análisis de sentimiento de las reseñas mediante IA. La arquitectura de microservicios usa RabbitMQ para procesar las tareas pesadas de forma asíncrona sin frenar la experiencia de uso.",
        },
        cafe: {
            title: "Café El Mejor",
            subtitle: "Sistema de Gestión para Cafetería",
            description: "Aplicación Full Stack desarrollada para el control de inventario y el registro de ventas, mejorando la organización y precisión administrativa del negocio.",
        },
        restaurant: {
            title: "Sistema de Gestión de Restaurante",
            subtitle: "API REST y Frontend Web",
            description: "Sistema completo para digitalizar la administración de menús y comandas, optimizando la comunicación del personal y el procesamiento de pedidos mediante una API REST y una interfaz web operativa.",
        },
        nimbus: {
            title: "Nimbus Art",
            subtitle: "E-commerce de Arte Personalizado",
            description: "Página web desarrollada para la venta de cuadros personalizados, con diseño moderno y experiencia de usuario optimizada para mostrar y comercializar obras de arte de manera profesional.",
        },
    },
    certifications: {
        title: ["Mis", "Certificaciones"],
        intro: "Formación complementaria en datos, Business Intelligence e inteligencia artificial.",
        december: "Dic. 2026",
        more: "Ver certificados en LinkedIn",
        powerBi: {
            title: "Power BI",
            description: "Conexión de orígenes de datos, limpieza y transformación con Power Query, modelado y creación de informes y paneles interactivos.",
        },
        statistics: {
            title: "Métodos estadísticos en data analytics",
            description: "Estadística descriptiva, distribuciones de probabilidad, intervalos de confianza, contraste de hipótesis, correlación y regresión.",
        },
        gemini: {
            title: "Domina la IA con Gemini",
            description: "Ingeniería de prompts, síntesis de información y herramientas de Google Gemini como Deep Research, Canvas y NotebookLM.",
        },
        responsibleAi: {
            title: "Uso responsable de la IA generativa",
            description: "Aplicación ética y segura de la IA generativa, evaluación crítica de resultados y mitigación de riesgos.",
        },
    },
    contact: {
        title: "Contáctame",
        text: "¿Buscas a alguien para tu equipo de datos, BI o desarrollo, o quieres colaborar en un proyecto? ¡Envíame un mensaje directo o contáctame por redes!",
    },
    footer: {
        builtWith: "Diseñado y desarrollado con",
        by: "por",
    },
};

export type Translation = typeof es;

const en: Translation = {
    meta: {
        title: "Miranda Julieta Guerra | Software Development & Data/BI",
        description: "Portfolio of Miranda Julieta Guerra, Programmer Analyst and advanced Computer Engineering student (UNAJ). Software development, data and Business Intelligence.",
    },
    nav: {
        about: "About me",
        experience: "Experience",
        projects: "Projects",
        certifications: "Certifications",
        contact: "Contact",
        openMenu: "Open menu",
        closeMenu: "Close menu",
        language: "Language",
        lightMode: "Light mode",
        darkMode: "Dark mode",
    },
    hero: {
        greeting: "Hi, I'm",
        role: "Programmer Analyst",
        focus: ["Software Development", "Data / BI"],
        studies: "Advanced Computer Engineering student",
        projectsButton: "View Projects",
        contactButton: "Contact me",
        scrollDown: "Go to About me",
    },
    about: {
        title: ["About", "Me"],
        paragraphs: [
            "I'm a Programmer Analyst and an advanced Computer Engineering student at UNAJ, in Argentina. I have a background in software development and I'm specializing in data and Business Intelligence.",
            "I've helped build full stack applications, working on backend, frontend and database design, almost always as part of a team. I like understanding how a system is built, and also what can be learned from the data it generates.",
            "I'm looking for an internship or a part-time junior role in data, BI or development, where I can contribute what I know and keep learning.",
        ],
        stackTitle: "My Tech Stack",
        groups: {
            development: "Development",
            data: "Data & BI",
            databases: "Databases",
            tools: "Architecture & tools",
        },
        skills: {
            statistics: "Applied statistics",
            microservices: "Microservices",
            generativeAi: "Generative AI",
        },
    },
    experience: {
        title: ["Experience and", "Education"],
        crisalis: {
            title: "Crisalis Bootcamp, 9th edition",
            place: "Finnegans",
            period: "Nov 2026 - Present",
            description: "Intensive program in enterprise software development. I work with Python, SQL and CSS, business process modeling with BPMN, integration of artificial intelligence tools, and team challenges using Design Thinking.",
            tags: ["Python", "SQL", "BPMN", "AI", "Design Thinking"],
        },
        scholarship: {
            title: "University Scholarship Program",
            place: "Fundación Pampa Energía and Fundación Pescar",
            period: "2026",
            description: "Selected scholarship recipient. Training in effective communication, teamwork, leadership, organization and preparation for professional life.",
            tags: ["Communication", "Teamwork", "Leadership"],
        },
        analyst: {
            title: "Programmer Analyst",
            place: "Universidad Nacional Arturo Jauretche (UNAJ)",
            period: "2023 - 2026",
            description: "Intermediate degree within the Computer Engineering program. Programming, algorithms and data structures, databases, software engineering, operating systems and networks.",
            tags: [],
        },
        engineering: {
            title: "Computer Engineering",
            place: "Universidad Nacional Arturo Jauretche (UNAJ)",
            period: "2023 - Present",
            description: "Degree in progress, at an advanced stage, with a focus on Data Analytics, Business Intelligence and Product Analytics.",
            tags: [],
        },
    },
    projects: {
        title: ["Featured", "Projects"],
        intro: "Web and mobile applications, from database design to user interface, most of them built in teams during my studies.",
        inProgress: "In progress",
        live: "View site",
        code: "View Code",
        aiTag: "AI",
        more: "See more projects on GitHub",
        petbridge: {
            title: "PetBridge",
            subtitle: "Hybrid platform for lost pets",
            description: "An app that helps reunite lost pets with their families, available for Android and web. Users can post lost or found pets, report sightings and find nearby shelters and vets on a map, with authentication, data storage and photo uploads. A team academic project that also has web and native Android versions, the latter in Kotlin and Jetpack Compose.",
        },
        soundlist: {
            title: "SoundList",
            subtitle: "Distributed Social Platform (Microservices)",
            description: "A social network for reviewing songs and albums, with Spotify integration and AI-based sentiment analysis of the reviews. Its microservices architecture uses RabbitMQ to process heavy tasks asynchronously without slowing down the user experience.",
        },
        cafe: {
            title: "Café El Mejor",
            subtitle: "Coffee Shop Management System",
            description: "Full stack application for inventory control and sales tracking, improving the organization and accuracy of the business's administration.",
        },
        restaurant: {
            title: "Restaurant Management System",
            subtitle: "REST API and Web Frontend",
            description: "A complete system to digitize menu and order management, improving staff communication and order processing through a REST API and a working web interface.",
        },
        nimbus: {
            title: "Nimbus Art",
            subtitle: "Custom Art E-commerce",
            description: "Website built to sell custom artwork, with a modern design and a user experience optimized to showcase and sell the pieces professionally.",
        },
    },
    certifications: {
        title: ["My", "Certifications"],
        intro: "Additional training in data, Business Intelligence and artificial intelligence.",
        december: "Dec 2026",
        more: "View certificates on LinkedIn",
        powerBi: {
            title: "Power BI",
            description: "Connecting data sources, cleaning and transforming data with Power Query, data modeling, and building interactive reports and dashboards.",
        },
        statistics: {
            title: "Statistical methods in data analytics",
            description: "Descriptive statistics, probability distributions, confidence intervals, hypothesis testing, correlation and regression.",
        },
        gemini: {
            title: "Master AI with Gemini",
            description: "Prompt engineering, information synthesis and Google Gemini tools such as Deep Research, Canvas and NotebookLM.",
        },
        responsibleAi: {
            title: "Responsible use of generative AI",
            description: "Ethical and safe application of generative AI, critical evaluation of results and risk mitigation.",
        },
    },
    contact: {
        title: "Contact me",
        text: "Looking for someone for your data, BI or development team, or want to collaborate on a project? Send me a message or reach out on social media!",
    },
    footer: {
        builtWith: "Designed and built with",
        by: "by",
    },
};

const pt: Translation = {
    meta: {
        title: "Miranda Julieta Guerra | Desenvolvimento de software & Data/BI",
        description: "Portfólio de Miranda Julieta Guerra, Analista Programadora e estudante avançada de Engenharia da Computação (UNAJ). Desenvolvimento de software, dados e Business Intelligence.",
    },
    nav: {
        about: "Sobre mim",
        experience: "Experiência",
        projects: "Projetos",
        certifications: "Certificações",
        contact: "Contato",
        openMenu: "Abrir menu",
        closeMenu: "Fechar menu",
        language: "Idioma",
        lightMode: "Modo claro",
        darkMode: "Modo escuro",
    },
    hero: {
        greeting: "Olá, eu sou",
        role: "Analista Programadora",
        focus: ["Desenvolvimento de software", "Data / BI"],
        studies: "Estudante avançada de Engenharia da Computação",
        projectsButton: "Ver Projetos",
        contactButton: "Entrar em contato",
        scrollDown: "Ir para Sobre mim",
    },
    about: {
        title: ["Sobre", "Mim"],
        paragraphs: [
            "Sou Analista Programadora e estudante avançada de Engenharia da Computação na UNAJ, na Argentina. Tenho base em desenvolvimento de software e estou me especializando em dados e Business Intelligence.",
            "Participei do desenvolvimento de aplicações full stack, trabalhando com backend, frontend e modelagem de bancos de dados, quase sempre em equipe. Gosto de entender como um sistema é construído e também o que se pode aprender com os dados que ele gera.",
            "Busco um estágio ou uma vaga júnior de meio período em dados, BI ou desenvolvimento, onde eu possa contribuir com o que sei e continuar aprendendo.",
        ],
        stackTitle: "Minha Stack Técnica",
        groups: {
            development: "Desenvolvimento",
            data: "Dados & BI",
            databases: "Bancos de dados",
            tools: "Arquitetura & ferramentas",
        },
        skills: {
            statistics: "Estatística aplicada",
            microservices: "Microsserviços",
            generativeAi: "IA generativa",
        },
    },
    experience: {
        title: ["Experiência e", "Formação"],
        crisalis: {
            title: "Bootcamp Crisalis, 9ª edição",
            place: "Finnegans",
            period: "Nov. 2026 - Atualmente",
            description: "Programa intensivo de desenvolvimento de software empresarial. Trabalho com Python, SQL e CSS, modelagem de processos de negócio com BPMN, integração de ferramentas de inteligência artificial e resolução de desafios em equipe com Design Thinking.",
            tags: ["Python", "SQL", "BPMN", "IA", "Design Thinking"],
        },
        scholarship: {
            title: "Programa de Bolsas Universitárias",
            place: "Fundación Pampa Energía e Fundación Pescar",
            period: "2026",
            description: "Bolsista selecionada. Formação em comunicação eficaz, trabalho em equipe, liderança, organização e preparação para o ambiente profissional.",
            tags: ["Comunicação", "Trabalho em equipe", "Liderança"],
        },
        analyst: {
            title: "Analista Programadora",
            place: "Universidad Nacional Arturo Jauretche (UNAJ)",
            period: "2023 - 2026",
            description: "Título intermediário do curso de Engenharia da Computação. Programação, algoritmos e estruturas de dados, bancos de dados, engenharia de software, sistemas operacionais e redes.",
            tags: [],
        },
        engineering: {
            title: "Engenharia da Computação",
            place: "Universidad Nacional Arturo Jauretche (UNAJ)",
            period: "2023 - Atualmente",
            description: "Curso em andamento, em etapa avançada, com foco em Data Analytics, Business Intelligence e Product Analytics.",
            tags: [],
        },
    },
    projects: {
        title: ["Projetos em", "Destaque"],
        intro: "Aplicações web e mobile, da modelagem do banco de dados à interface, a maioria desenvolvida em equipe durante a minha formação.",
        inProgress: "Em desenvolvimento",
        live: "Ver site",
        code: "Ver Código",
        aiTag: "IA",
        more: "Ver mais projetos no GitHub",
        petbridge: {
            title: "PetBridge",
            subtitle: "Plataforma híbrida para pets perdidos",
            description: "Aplicativo para reunir pets perdidos com suas famílias, disponível para Android e web. Permite publicar pets perdidos ou encontrados, relatar avistamentos e buscar abrigos e clínicas veterinárias próximas em um mapa, com autenticação, armazenamento de dados e envio de fotos. Projeto acadêmico em equipe que também tem versões web e Android nativa, esta em Kotlin e Jetpack Compose.",
        },
        soundlist: {
            title: "SoundList",
            subtitle: "Plataforma Social Distribuída (Microsserviços)",
            description: "Rede social para avaliar músicas e álbuns, com integração com o Spotify e análise de sentimento das avaliações por meio de IA. A arquitetura de microsserviços usa RabbitMQ para processar tarefas pesadas de forma assíncrona, sem prejudicar a experiência de uso.",
        },
        cafe: {
            title: "Café El Mejor",
            subtitle: "Sistema de Gestão para Cafeteria",
            description: "Aplicação full stack desenvolvida para o controle de estoque e o registro de vendas, melhorando a organização e a precisão administrativa do negócio.",
        },
        restaurant: {
            title: "Sistema de Gestão de Restaurante",
            subtitle: "API REST e Frontend Web",
            description: "Sistema completo para digitalizar a gestão de cardápios e comandas, otimizando a comunicação da equipe e o processamento de pedidos por meio de uma API REST e uma interface web operacional.",
        },
        nimbus: {
            title: "Nimbus Art",
            subtitle: "E-commerce de Arte Personalizada",
            description: "Site desenvolvido para a venda de quadros personalizados, com design moderno e experiência de usuário otimizada para expor e vender obras de arte de forma profissional.",
        },
    },
    certifications: {
        title: ["Minhas", "Certificações"],
        intro: "Formação complementar em dados, Business Intelligence e inteligência artificial.",
        december: "Dez. 2026",
        more: "Ver certificados no LinkedIn",
        powerBi: {
            title: "Power BI",
            description: "Conexão de fontes de dados, limpeza e transformação com Power Query, modelagem e criação de relatórios e painéis interativos.",
        },
        statistics: {
            title: "Métodos estatísticos em data analytics",
            description: "Estatística descritiva, distribuições de probabilidade, intervalos de confiança, teste de hipóteses, correlação e regressão.",
        },
        gemini: {
            title: "Domine a IA com o Gemini",
            description: "Engenharia de prompts, síntese de informações e ferramentas do Google Gemini como Deep Research, Canvas e NotebookLM.",
        },
        responsibleAi: {
            title: "Uso responsável da IA generativa",
            description: "Aplicação ética e segura da IA generativa, avaliação crítica de resultados e mitigação de riscos.",
        },
    },
    contact: {
        title: "Entre em contato",
        text: "Procura alguém para a sua equipe de dados, BI ou desenvolvimento, ou quer colaborar em um projeto? Envie uma mensagem ou fale comigo pelas redes!",
    },
    footer: {
        builtWith: "Projetado e desenvolvido com",
        by: "por",
    },
};

const zh: Translation = {
    meta: {
        title: "Miranda Julieta Guerra | 软件开发与数据/BI",
        description: "Miranda Julieta Guerra 的作品集：程序分析师，计算机工程专业高年级学生（UNAJ）。专注软件开发、数据与商业智能。",
    },
    nav: {
        about: "关于我",
        experience: "经历",
        projects: "项目",
        certifications: "证书",
        contact: "联系",
        openMenu: "打开菜单",
        closeMenu: "关闭菜单",
        language: "语言",
        lightMode: "浅色模式",
        darkMode: "深色模式",
    },
    hero: {
        greeting: "你好，我是",
        role: "程序分析师",
        focus: ["软件开发", "数据 / BI"],
        studies: "计算机工程专业高年级学生",
        projectsButton: "查看项目",
        contactButton: "联系我",
        scrollDown: "前往“关于我”",
    },
    about: {
        title: ["", "关于我"],
        paragraphs: [
            "我是一名程序分析师，也是阿根廷阿图罗·豪雷切国立大学（UNAJ）计算机工程专业的高年级学生。我具备软件开发基础，目前正专注于数据与商业智能方向。",
            "我参与过多个全栈应用的开发，涉及后端、前端和数据库设计，大多以团队协作的方式完成。我喜欢了解系统是如何构建的，也喜欢探索能从系统产生的数据中学到什么。",
            "我正在寻找数据、BI 或软件开发方向的实习或兼职初级岗位，希望在贡献所学的同时继续成长。",
        ],
        stackTitle: "我的技术栈",
        groups: {
            development: "开发",
            data: "数据与 BI",
            databases: "数据库",
            tools: "架构与工具",
        },
        skills: {
            statistics: "应用统计",
            microservices: "微服务",
            generativeAi: "生成式 AI",
        },
    },
    experience: {
        title: ["", "经历与教育"],
        crisalis: {
            title: "Crisalis 训练营（第 9 期）",
            place: "Finnegans",
            period: "2026年11月 - 至今",
            description: "企业级软件开发强化培训项目。使用 Python、SQL 和 CSS，运用 BPMN 进行业务流程建模，集成人工智能工具，并通过设计思维以团队形式解决实际挑战。",
            tags: ["Python", "SQL", "BPMN", "AI", "设计思维"],
        },
        scholarship: {
            title: "大学奖学金项目",
            place: "Fundación Pampa Energía 与 Fundación Pescar",
            period: "2026年",
            description: "入选奖学金获得者。接受有效沟通、团队合作、领导力、组织能力及职场准备方面的培训。",
            tags: ["沟通", "团队合作", "领导力"],
        },
        analyst: {
            title: "程序分析师",
            place: "阿图罗·豪雷切国立大学（UNAJ）",
            period: "2023年 - 2026年",
            description: "计算机工程专业的中级学位。课程包括编程、算法与数据结构、数据库、软件工程、操作系统和计算机网络。",
            tags: [],
        },
        engineering: {
            title: "计算机工程",
            place: "阿图罗·豪雷切国立大学（UNAJ）",
            period: "2023年 - 至今",
            description: "在读，已进入高年级阶段，侧重数据分析、商业智能和产品分析。",
            tags: [],
        },
    },
    projects: {
        title: ["", "精选项目"],
        intro: "从数据库设计到用户界面的 Web 与移动应用，大多为学习期间的团队作品。",
        inProgress: "开发中",
        live: "访问网站",
        code: "查看代码",
        aiTag: "AI",
        more: "在 GitHub 上查看更多项目",
        petbridge: {
            title: "PetBridge",
            subtitle: "走失宠物跨平台应用",
            description: "帮助走失宠物与家人团聚的应用，支持 Android 和 Web。用户可以发布走失或寻获宠物的信息、上报目击情况，并在地图上查找附近的收容所和宠物医院，同时具备身份验证、数据存储和照片上传功能。这是一个团队学术项目，另有 Web 版本以及使用 Kotlin 和 Jetpack Compose 开发的 Android 原生版本。",
        },
        soundlist: {
            title: "SoundList",
            subtitle: "分布式社交平台（微服务）",
            description: "用于点评歌曲和专辑的社交网络，集成 Spotify，并通过 AI 对评论进行情感分析。其微服务架构使用 RabbitMQ 异步处理繁重任务，不影响用户体验。",
        },
        cafe: {
            title: "Café El Mejor",
            subtitle: "咖啡店管理系统",
            description: "用于库存管理和销售记录的全栈应用，提升了店铺管理的条理性和准确性。",
        },
        restaurant: {
            title: "餐厅管理系统",
            subtitle: "REST API 与 Web 前端",
            description: "将菜单和点单管理数字化的完整系统，通过 REST API 和实用的 Web 界面优化员工沟通与订单处理。",
        },
        nimbus: {
            title: "Nimbus Art",
            subtitle: "定制艺术品电商",
            description: "用于销售定制画作的网站，设计现代，用户体验经过优化，以专业的方式展示和销售艺术作品。",
        },
    },
    certifications: {
        title: ["", "我的证书"],
        intro: "数据、商业智能和人工智能方面的补充培训。",
        december: "2026年12月",
        more: "在 LinkedIn 上查看证书",
        powerBi: {
            title: "Power BI",
            description: "连接数据源，使用 Power Query 清洗和转换数据，数据建模，以及创建交互式报表和仪表板。",
        },
        statistics: {
            title: "数据分析中的统计方法",
            description: "描述性统计、概率分布、置信区间、假设检验、相关性与回归分析。",
        },
        gemini: {
            title: "掌握 Gemini 人工智能",
            description: "提示词工程、信息整合，以及 Deep Research、Canvas 和 NotebookLM 等 Google Gemini 工具。",
        },
        responsibleAi: {
            title: "负责任地使用生成式 AI",
            description: "以合乎道德且安全的方式应用生成式 AI，批判性地评估结果并降低风险。",
        },
    },
    contact: {
        title: "联系我",
        text: "您的数据、BI 或开发团队正在招人，或者想合作开展项目？欢迎给我发消息，或通过社交平台联系我！",
    },
    footer: {
        builtWith: "设计与开发",
        by: "",
    },
};

const ko: Translation = {
    meta: {
        title: "Miranda Julieta Guerra | 소프트웨어 개발 & 데이터/BI",
        description: "Miranda Julieta Guerra의 포트폴리오. 프로그래머 분석가이자 컴퓨터공학 전공 고학년 학생(UNAJ). 소프트웨어 개발, 데이터, 비즈니스 인텔리전스.",
    },
    nav: {
        about: "소개",
        experience: "경력",
        projects: "프로젝트",
        certifications: "수료증",
        contact: "연락처",
        openMenu: "메뉴 열기",
        closeMenu: "메뉴 닫기",
        language: "언어",
        lightMode: "라이트 모드",
        darkMode: "다크 모드",
    },
    hero: {
        greeting: "안녕하세요, 저는",
        role: "프로그래머 분석가",
        focus: ["소프트웨어 개발", "데이터 / BI"],
        studies: "컴퓨터공학 전공 고학년 학생",
        projectsButton: "프로젝트 보기",
        contactButton: "연락하기",
        scrollDown: "소개로 이동",
    },
    about: {
        title: ["", "소개"],
        paragraphs: [
            "저는 프로그래머 분석가이자 아르헨티나 아르투로 하우레체 국립대학교(UNAJ)에서 컴퓨터공학을 전공하는 고학년 학생입니다. 소프트웨어 개발 기초를 바탕으로 데이터와 비즈니스 인텔리전스 분야를 전문적으로 공부하고 있습니다.",
            "풀스택 애플리케이션 개발에 참여하며 백엔드, 프론트엔드, 데이터베이스 설계를 대부분 팀으로 진행했습니다. 시스템이 어떻게 만들어지는지, 그리고 그 시스템이 만들어내는 데이터에서 무엇을 배울 수 있는지에 관심이 많습니다.",
            "데이터, BI 또는 개발 분야의 인턴십이나 파트타임 주니어 직무를 찾고 있습니다. 제가 아는 것으로 기여하면서 계속 배우고 싶습니다.",
        ],
        stackTitle: "기술 스택",
        groups: {
            development: "개발",
            data: "데이터 & BI",
            databases: "데이터베이스",
            tools: "아키텍처 & 도구",
        },
        skills: {
            statistics: "응용 통계",
            microservices: "마이크로서비스",
            generativeAi: "생성형 AI",
        },
    },
    experience: {
        title: ["경력 및", "학력"],
        crisalis: {
            title: "Crisalis 부트캠프 9기",
            place: "Finnegans",
            period: "2026년 11월 - 현재",
            description: "기업용 소프트웨어 개발 집중 교육 프로그램. Python, SQL, CSS를 사용하고, BPMN으로 비즈니스 프로세스를 모델링하며, 인공지능 도구를 통합하고, 디자인 씽킹을 활용해 팀으로 과제를 해결합니다.",
            tags: ["Python", "SQL", "BPMN", "AI", "디자인 씽킹"],
        },
        scholarship: {
            title: "대학 장학 프로그램",
            place: "Fundación Pampa Energía 및 Fundación Pescar",
            period: "2026년",
            description: "장학생으로 선발되어 효과적인 의사소통, 팀워크, 리더십, 조직력, 직무 준비에 관한 교육을 받았습니다.",
            tags: ["의사소통", "팀워크", "리더십"],
        },
        analyst: {
            title: "프로그래머 분석가",
            place: "아르투로 하우레체 국립대학교(UNAJ)",
            period: "2023년 - 2026년",
            description: "컴퓨터공학 과정의 중간 학위. 프로그래밍, 알고리즘과 자료구조, 데이터베이스, 소프트웨어 공학, 운영체제, 네트워크.",
            tags: [],
        },
        engineering: {
            title: "컴퓨터공학",
            place: "아르투로 하우레체 국립대학교(UNAJ)",
            period: "2023년 - 현재",
            description: "재학 중(고학년). 데이터 분석, 비즈니스 인텔리전스, 프로덕트 분석에 중점을 두고 있습니다.",
            tags: [],
        },
    },
    projects: {
        title: ["주요", "프로젝트"],
        intro: "데이터베이스 설계부터 사용자 인터페이스까지, 대부분 재학 중 팀으로 개발한 웹 및 모바일 애플리케이션입니다.",
        inProgress: "개발 중",
        live: "사이트 보기",
        code: "코드 보기",
        aiTag: "AI",
        more: "GitHub에서 더 많은 프로젝트 보기",
        petbridge: {
            title: "PetBridge",
            subtitle: "실종 반려동물을 위한 하이브리드 플랫폼",
            description: "잃어버린 반려동물이 가족을 다시 만나도록 돕는 앱으로, Android와 웹을 지원합니다. 실종되거나 발견된 반려동물을 등록하고, 목격 정보를 제보하고, 지도에서 가까운 보호소와 동물병원을 찾을 수 있으며, 인증, 데이터 저장, 사진 업로드 기능을 갖추고 있습니다. 팀 학술 프로젝트로, 웹 버전과 Kotlin 및 Jetpack Compose로 만든 Android 네이티브 버전도 있습니다.",
        },
        soundlist: {
            title: "SoundList",
            subtitle: "분산형 소셜 플랫폼(마이크로서비스)",
            description: "노래와 앨범을 리뷰하는 소셜 네트워크로, Spotify 연동과 AI 기반 리뷰 감성 분석을 제공합니다. 마이크로서비스 아키텍처에서 RabbitMQ로 무거운 작업을 비동기 처리하여 사용자 경험을 저해하지 않습니다.",
        },
        cafe: {
            title: "Café El Mejor",
            subtitle: "카페 관리 시스템",
            description: "재고 관리와 판매 기록을 위한 풀스택 애플리케이션으로, 매장 운영의 체계성과 정확성을 높였습니다.",
        },
        restaurant: {
            title: "레스토랑 관리 시스템",
            subtitle: "REST API 및 웹 프론트엔드",
            description: "메뉴와 주문 관리를 디지털화하는 시스템으로, REST API와 실용적인 웹 인터페이스를 통해 직원 간 소통과 주문 처리를 최적화합니다.",
        },
        nimbus: {
            title: "Nimbus Art",
            subtitle: "맞춤형 아트 이커머스",
            description: "맞춤 제작 그림을 판매하는 웹사이트로, 현대적인 디자인과 작품을 전문적으로 전시하고 판매하도록 최적화된 사용자 경험을 갖추고 있습니다.",
        },
    },
    certifications: {
        title: ["", "수료증"],
        intro: "데이터, 비즈니스 인텔리전스, 인공지능 분야의 추가 교육 과정입니다.",
        december: "2026년 12월",
        more: "LinkedIn에서 수료증 보기",
        powerBi: {
            title: "Power BI",
            description: "데이터 원본 연결, Power Query를 활용한 데이터 정제 및 변환, 모델링, 대화형 보고서와 대시보드 제작.",
        },
        statistics: {
            title: "데이터 분석을 위한 통계 방법",
            description: "기술 통계, 확률 분포, 신뢰 구간, 가설 검정, 상관관계 및 회귀 분석.",
        },
        gemini: {
            title: "Gemini로 AI 마스터하기",
            description: "프롬프트 엔지니어링, 정보 종합, 그리고 Deep Research, Canvas, NotebookLM 등 Google Gemini 도구.",
        },
        responsibleAi: {
            title: "생성형 AI의 책임 있는 사용",
            description: "생성형 AI의 윤리적이고 안전한 활용, 결과에 대한 비판적 평가 및 위험 완화.",
        },
    },
    contact: {
        title: "연락하기",
        text: "데이터, BI 또는 개발 팀에서 함께할 사람을 찾고 계시거나 프로젝트를 함께하고 싶으신가요? 메시지를 보내시거나 소셜 미디어로 연락해 주세요!",
    },
    footer: {
        builtWith: "디자인 및 개발",
        by: "",
    },
};

export const translations: Record<Language, Translation> = { es, en, pt, zh, ko };
