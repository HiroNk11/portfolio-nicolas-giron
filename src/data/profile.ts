export type Language = "en" | "es";
export type Localized = Record<Language, string>;
export const text = (en: string, es: string): Localized => ({ en, es });
export const profile = {
  name: "Nicolás Girón",
  location: "Buenos Aires, Argentina",
  github: "https://github.com/HiroNk11",
  linkedin: "https://www.linkedin.com/in/nicolas-giron11/",
  email: "nicolaseduardogiron@gmail.com" as string | null,
  role: text(
    "Systems Engineer & Software / AI Product Engineer",
    "Ingeniero en Sistemas & Software / AI Product Engineer",
  ),
  headline: text("Software that works.", "Software que funciona."),
  headlineAccent: text("And stands up to scrutiny.", "Y resiste el análisis."),
  introduction: text(
    "I build full-stack applications and AI-assisted workflows with a focus on reliable data, traceable decisions and maintainable systems.",
    "Desarrollo aplicaciones full-stack y flujos asistidos por IA con foco en datos confiables, decisiones trazables y sistemas mantenibles.",
  ),
  background: text(
    "Systems Engineer (UAI). IT Auditor at EY (2023–2026). Connecting software engineering with a controls-first perspective.",
    "Ingeniero en Sistemas (UAI). Experiencia como Auditor IT en EY (2023–2026). Integro ingeniería de software con una mirada de controles y calidad.",
  ),
};
export const copy = {
  skip: text("Skip to content", "Saltar al contenido"),
  work: text("Work", "Proyectos"),
  experience: text("Experience", "Experiencia"),
  contact: text("Contact", "Contacto"),
  menu: text("Menu", "Menú"),
  aiBoundary: text(
    "AI proposes. Your rules decide.",
    "La IA propone. Tus reglas deciden.",
  ),
  heroLabel: text(
    "ENGINEERING · DATA · CONTROLS",
    "INGENIERÍA · DATOS · CONTROLES",
  ),
  viewWork: text("Explore my work", "Explorar proyectos"),
  resume: text("Download CV", "Descargar CV"),
  viewResume: text("View CV", "Ver CV"),
  featured: text("FEATURED CASE STUDY", "CASO DE ESTUDIO DESTACADO"),
  caseTitle: text("From order to evidence.", "Del pedido a la evidencia."),
  caseIntro: text(
    "ComercioPedidos is a full-stack order and inventory system. Six engineering stages connect secure transactions, AI-assisted ordering and auditable payments.",
    "ComercioPedidos es un sistema full-stack de pedidos e inventario. Seis etapas conectan transacciones seguras, pedidos asistidos por IA y pagos auditables.",
  ),
  repository: text("View source", "Ver código"),
  demo: text("Explore demo", "Probar demo"),
  demoNote: text(
    "Public showcase with sample data. Full implementation and tests are available in the repository.",
    "Demo pública con datos de ejemplo. La implementación completa y las pruebas están en el repositorio.",
  ),
  backendTests: text("backend tests", "tests de backend"),
  frontendTests: text("client-core tests", "tests de núcleo frontend"),
  stagesLabel: text("engineering stages", "etapas de ingeniería"),
  architecture: text("Layered architecture", "Arquitectura en capas"),
  architectureNote: text(
    "Domain rules live in Application; external services stay behind interfaces.",
    "Las reglas de dominio viven en Application; los servicios externos se aíslan detrás de interfaces.",
  ),
  galleryLabel: text(
    "Implementation snapshots",
    "Capturas de la implementación",
  ),
  selected: text("SELECTED ENGINEERING PROJECTS", "PROYECTOS DE INGENIERÍA"),
  selectedTitle: text(
    "Different problems. Same rigor.",
    "Distintos problemas. El mismo rigor.",
  ),
  selectedIntro: text(
    "APIs, operational applications and focused experiments in AI and access controls.",
    "APIs, aplicaciones operativas y experimentos enfocados en IA y controles de acceso.",
  ),
  all: text("All projects", "Todos"),
  fullstack: text("Full-stack & APIs", "Full-stack y APIs"),
  security: text("Security & audit", "Seguridad y auditoría"),
  ai: text("AI & automation", "IA y automatización"),
  filterLabel: text("Filter projects", "Filtrar proyectos"),
  localMvp: text(
    "Local MVP · source not yet published",
    "MVP local · código aún no publicado",
  ),
  experienceLabel: text("EXPERIENCE & EDUCATION", "EXPERIENCIA Y FORMACIÓN"),
  experienceTitle: text(
    "A broader view of the system.",
    "Una mirada integral del sistema.",
  ),
  experienceIntro: text(
    "IT audit taught me to ask what can fail, which evidence matters and how controls are verified. I bring those questions into the software I build.",
    "La auditoría IT me enseñó a preguntar qué puede fallar, qué evidencia importa y cómo se verifican los controles. Llevo esas preguntas al software que construyo.",
  ),
  education: text("Education", "Formación"),
  stack: text("Technical toolkit", "Herramientas técnicas"),
  contactLabel: text("LET’S CONNECT", "CONVERSEMOS"),
  contactTitle: text("Build with intention.", "Construir con intención."),
  contactIntro: text(
    "Interested in software engineering, AI products and systems where data quality and accountability matter. Let’s talk.",
    "Me interesan la ingeniería de software, los productos con IA y los sistemas donde importan la calidad de datos y la trazabilidad. Conversemos.",
  ),
  emailFallback: text(
    "For email contact, send me a message on LinkedIn.",
    "Para contactarme por email, escribime por LinkedIn.",
  ),
  email: text("Send email", "Enviar email"),
  footer: text(
    "Built with React, TypeScript & care.",
    "Hecho con React, TypeScript y atención al detalle.",
  ),
  resumeHeading: text("Professional profile", "Perfil profesional"),
  projectsHeading: text("Engineering projects", "Proyectos de ingeniería"),
  languageLabel: text("Language", "Idioma"),
};
export const stages = [
  {
    title: text("Secure foundations", "Bases seguras"),
    body: text(
      "Configurable JWT/OIDC, Admin/Operador vs Cliente RBAC, resource ownership, strict DTO validation and RFC 7807 ProblemDetails.",
      "JWT/OIDC configurable, RBAC Admin/Operador y Cliente, propiedad de recursos, validación de DTOs y RFC 7807 ProblemDetails.",
    ),
  },
  {
    title: text("Resilient clients", "Clientes resilientes"),
    body: text(
      "Shared error parsing, field-level feedback, clear session states and double-submit prevention across React and Expo.",
      "Parsing centralizado de errores, validación por campo, estados de sesión claros y prevención de doble envío en React y Expo.",
    ),
  },
  {
    title: text("Transactional inventory", "Inventario transaccional"),
    body: text(
      "Optimistic concurrency, atomic stock reservation/release, low-stock alerts and audited order-state transitions.",
      "Concurrencia optimista, reserva/liberación atómica de stock, alertas de reposición y transiciones de pedido auditadas.",
    ),
  },
  {
    title: text("AI with boundaries", "IA con límites"),
    body: text(
      "Natural-language drafts with deterministic catalog/stock validation and local fallback. AI never writes orders or changes stock. Idempotency-Key and an HMAC-signed outbox prepare n8n integration.",
      "Borradores en lenguaje natural con validación determinística de catálogo/stock y fallback local. La IA nunca crea pedidos ni cambia stock. Idempotency-Key y outbox firmado con HMAC preparan la integración con n8n.",
    ),
  },
  {
    title: text("Operational visibility", "Visibilidad operativa"),
    body: text(
      "RBAC-protected sales KPIs, stock reporting and CSV/XLSX exports with spreadsheet formula-injection protection.",
      "KPIs de ventas, reportes de stock y exportaciones CSV/XLSX protegidos por RBAC y contra inyección de fórmulas.",
    ),
  },
  {
    title: text("Payments & evidence", "Pagos y evidencia"),
    body: text(
      "Mercado Pago Checkout Pro integration, HMAC-SHA256 webhook verification with reverse-fetch and downloadable non-fiscal PDF receipts. Public payment demonstrations are simulated.",
      "Integración con Mercado Pago Checkout Pro, verificación de webhook HMAC-SHA256 con reverse-fetch y comprobantes PDF no fiscales. Las demostraciones públicas de pago son simuladas.",
    ),
  },
];
export const gallery = [
  {
    file: "01-catalog-and-order-flow.png",
    label: text("Order flow", "Flujo de pedidos"),
    caption: text(
      "Real catalog availability and a structured commercial order flow.",
      "Disponibilidad real de catálogo y flujo comercial de pedidos.",
    ),
  },
  {
    file: "05-ai-order-drafting.png",
    label: text("AI drafting", "Borrador IA"),
    caption: text(
      "A reviewable draft: catalog matches and stock warnings, before any transaction.",
      "Un borrador revisable: coincidencias de catálogo y advertencias de stock, antes de cualquier transacción.",
    ),
  },
  {
    file: "06-operational-reports.png",
    label: text("Reports", "Reportes"),
    caption: text(
      "Operational KPIs and protected CSV/XLSX exports.",
      "KPIs operativos y exportaciones CSV/XLSX protegidas.",
    ),
  },
  {
    file: "07-payments-and-receipts.png",
    label: text("Payments", "Pagos"),
    caption: text(
      "Simulated payment flow, payment status and downloadable PDF evidence.",
      "Flujo de pago simulado, estado del pago y comprobante PDF descargable.",
    ),
  },
];
export const experience = [
  {
    period: "2023–2026",
    company: "EY",
    title: text("External IT Auditor", "Auditor externo de IT"),
    body: text(
      "ITGC and ITAC controls in banking and insurance. Risk assessment, evidence review and traceability of technology controls.",
      "Controles ITGC e ITAC en banca y seguros. Evaluación de riesgos, revisión de evidencia y trazabilidad de controles tecnológicos.",
    ),
  },
  {
    period: "2022–2023",
    company: text("Independent", "Independiente"),
    title: text("Freelance Data Analyst", "Analista de datos freelance"),
    body: text(
      "SQL Server and MySQL queries, data analysis and information quality.",
      "Consultas con SQL Server y MySQL, análisis de datos y calidad de información.",
    ),
  },
  {
    period: "2021–2022",
    company: text("IT operations", "Operaciones IT"),
    title: text(
      "Network & Infrastructure Support",
      "Soporte de redes e infraestructura",
    ),
    body: text(
      "Technical support for networks and infrastructure, troubleshooting and operational continuity.",
      "Soporte técnico de redes e infraestructura, resolución de incidencias y continuidad operativa.",
    ),
  },
];
export const education = [
  {
    institution: "Universidad Abierta Interamericana",
    title: text(
      "Computer Systems Engineering",
      "Ingeniería en Sistemas Informáticos",
    ),
    period: "2023",
  },
  {
    institution: "Universidad Abierta Interamericana",
    title: text(
      "Systems Analyst · intermediate qualification",
      "Analista de Sistemas · título intermedio",
    ),
    period: "2022",
  },
  {
    institution: text(
      "National Technological University (UTN)",
      "Universidad Tecnológica Nacional (UTN)",
    ),
    title: text("Data Networks Technician", "Técnico en Redes de Datos"),
    period: "2014",
  },
  {
    institution: text(
      "National Technological University (UTN)",
      "Universidad Tecnológica Nacional (UTN)",
    ),
    title: text("PC Repair Technician", "Técnico en Reparación de PC"),
    period: "2013",
  },
];
export const toolkit = [
  {
    name: text("Backend & Data", "Backend y datos"),
    items: [
      text("C# / .NET", "C# / .NET"),
      text("ASP.NET Core", "ASP.NET Core"),
      text("EF Core / ADO.NET", "EF Core / ADO.NET"),
      text("SQL Server / MySQL", "SQL Server / MySQL"),
      text("Python / T-SQL", "Python / T-SQL"),
    ],
  },
  {
    name: text("AI & Automation", "IA y automatización"),
    items: [
      text("Structured outputs", "Salidas estructuradas"),
      text("Deterministic validation", "Validación determinística"),
      text("n8n / Webhooks", "n8n / Webhooks"),
      text("Agent evaluation", "Evaluación de agentes"),
      text("ETL / Reconciliation", "ETL / Conciliación"),
    ],
  },
  {
    name: text("Frontend & Mobile", "Frontend y mobile"),
    items: [
      text("React / TypeScript", "React / TypeScript"),
      text("React Native / Expo", "React Native / Expo"),
      text("Vite / Tailwind CSS", "Vite / Tailwind CSS"),
      text("Responsive UI", "UI responsiva"),
      text("Vitest / Playwright", "Vitest / Playwright"),
    ],
  },
  {
    name: text("Security & Audit", "Seguridad y auditoría"),
    items: [
      text("JWT / OIDC / RBAC", "JWT / OIDC / RBAC"),
      text("ITGC / ITAC / SoD", "ITGC / ITAC / SoD"),
      text("HMAC / SHA-256", "HMAC / SHA-256"),
      text("Idempotency / Outbox", "Idempotencia / Outbox"),
      text("Automated testing", "Pruebas automatizadas"),
    ],
  },
];
export const commerce = {
  title: "ComercioPedidos",
  layers: [
    "React / Expo",
    "API",
    "Application",
    "Infrastructure",
    "SQL Server",
  ],
  repository:
    "https://github.com/HiroNk11/Proyecto-BackEnd-BaseDeDatos-FrontEnd",
  demo: "https://nicolas-giron-comerciopedidos-demo.nicogiron09.chatgpt.site/",
  stack: [
    ".NET",
    "SQL Server",
    "React / TypeScript",
    "Expo",
    "OpenAI / fallback",
  ],
  backendTests: 177,
  frontendTests: 25,
};

export const resumeHighlights = [
  text(
    "Secure, transactional orders: JWT/OIDC, RBAC, optimistic concurrency, stock audit trails and RFC 7807 errors.",
    "Pedidos seguros y transaccionales: JWT/OIDC, RBAC, concurrencia optimista, auditoría de stock y errores RFC 7807.",
  ),
  text(
    "AI-assisted drafts with deterministic validation; idempotent checkout and an HMAC-signed outbox for n8n.",
    "Borradores con IA y validación determinística; checkout idempotente y outbox firmado con HMAC para n8n.",
  ),
  text(
    "Protected reporting, CSV/XLSX exports, Checkout Pro integration and non-fiscal PDF receipts.",
    "Reportes protegidos, exportaciones CSV/XLSX, integración Checkout Pro y comprobantes PDF no fiscales.",
  ),
];
