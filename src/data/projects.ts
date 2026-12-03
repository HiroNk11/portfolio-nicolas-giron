import { text, type Localized } from "./profile";
export type Category = "fullstack" | "security" | "ai";
export interface Project {
  id: string;
  title: string;
  category: Category;
  description: Localized;
  stack: string[];
  repository?: string;
  demo?: string;
  image?: string;
  diagram?: Localized[];
}
export const projects: Project[] = [
  {
    id: "renta",
    title: "RentaEquipos",
    category: "fullstack",
    description: text(
      "Equipment rentals with transactional availability checks and reservation/pickup/return states. 16 unit tests + 29 Playwright tests. Interactive static demo with fictional browser data; FinOps: $0 provider usage by default.",
      "Alquiler de equipos con disponibilidad transaccional, estados de reserva y retiros/devoluciones. 16 tests unitarios + 29 pruebas Playwright. Demo estática interactiva con datos ficticios en el navegador; FinOps: consumo de proveedores $0 por defecto.",
    ),
    stack: [".NET 10", "EF Core 10", "SQL Server", "Swagger"],
    repository: "https://github.com/HiroNk11/RentaEquipos",
    demo: "https://nicolas-giron-rentaequipos-demo.nicogiron09.chatgpt.site/",
    image: "rentaequipos.png",
  },
  {
    id: "rbac",
    title: "RBAC / ITGC",
    category: "security",
    description: text(
      "In-memory access-request API with segregation-of-duties validation, idempotency and SHA-256 hash-linked audit events. Account provisioning is not implemented.",
      "API de solicitudes de acceso en memoria con segregación de funciones, idempotencia y eventos auditados enlazados por SHA-256. No implementa aprovisionamiento de cuentas.",
    ),
    stack: [".NET 10", "RBAC / SoD", "SHA-256", "ITGC"],
    repository: "https://github.com/HiroNk11/rbac-itgc-provisioning",
    diagram: [
      text("Access request", "Solicitud de acceso"),
      text("RBAC + SoD", "RBAC + SoD"),
      text("Hash-linked evidence", "Evidencia enlazada por hash"),
    ],
  },
  {
    id: "triage",
    title: "incident-triage-agent",
    category: "ai",
    description: text(
      "Python agent MVP with restricted edits, pytest verification and SHA-256 audit records. 35 CI tests on Python 3.11–3.13. Offline by default; USE_REAL_LLM=true is required for external calls. Deterministic oracle benchmarks validate the pipeline, not LLM performance.",
      "MVP de agente Python con edición restringida, verificación con pytest y registros SHA-256. 35 tests en CI con Python 3.11–3.13. Offline por defecto; USE_REAL_LLM=true es obligatorio para llamadas externas. El oráculo determinístico valida el pipeline, no el rendimiento de un LLM.",
    ),
    stack: ["Python 3.11+", "pytest", "Sandbox", "Agent evaluation"],
    repository: "https://github.com/HiroNk11/incident-triage-agent",
    diagram: [
      text("Incident", "Incidente"),
      text("Propose + test", "Proponer + probar"),
      text("Audited result", "Resultado auditado"),
    ],
  },
  {
    id: "burger",
    title: "BurgerPedidos",
    category: "fullstack",
    description: text(
      "Food ordering with favorites, session sales ranking, non-stacking promotions, tracking and simulated checkout. 138 backend checks, 31 mobile tests, 18 demo tests and 3 Playwright journeys. Interactive static demo; FinOps: $0 provider usage by default.",
      "Pedidos con favoritos, ranking de la sesión, promociones sin acumulación, seguimiento y checkout simulado. 138 comprobaciones backend, 31 tests mobile, 18 de demo y 3 recorridos Playwright. Demo estática interactiva; FinOps: consumo de proveedores $0 por defecto.",
    ),
    stack: [".NET 10", "React", "React Native / Expo", "SQL Server"],
    repository: "https://github.com/HiroNk11/BurgerPedidos",
    demo: "https://burgerpedidos-demo.nicogiron09.chatgpt.site",
    image: "burgerpedidos.png",
  },
  {
    id: "turnos",
    title: "Sistema de Turnos",
    category: "fullstack",
    description: text(
      "Scheduling and partial-payment workflows with SQL concurrency controls, role separation and optional HTTPS client/server communication.",
      "Gestión de turnos y pagos parciales con controles de concurrencia SQL, separación de roles y comunicación cliente/servidor HTTPS opcional.",
    ),
    stack: ["C# / .NET", "WinForms", "ADO.NET", "SQL Server"],
    repository: "https://github.com/HiroNk11/Sistema-de-Turnos-",
    demo: "https://nicolas-giron-sistema-turnos-demo.nicogiron09.chatgpt.site/",
    image: "turnos.png",
  },
];

const commerceBackendTests = 209;
const commerceFrontendTests = 25;
export const commerce = {
  title: "ComercioPedidos",
  description: text(
    `Full-stack order and inventory management with ${commerceBackendTests} backend tests and ${commerceFrontendTests} client-core tests. AI Preview with scope guards and FinOps: explicit external-provider opt-in and $0 provider usage by default. Docker Compose with least-privilege SQL, /health/live, /health/ready, X-Correlation-ID and 429 ProblemDetails.`,
    `Gestión full-stack de pedidos e inventario con ${commerceBackendTests} tests backend y ${commerceFrontendTests} tests de núcleo frontend. IA en modo Preview con controles de alcance y FinOps: opt-in explícito para proveedores externos y consumo de proveedores $0 por defecto. Docker Compose con SQL de mínimos privilegios, /health/live, /health/ready, X-Correlation-ID y 429 ProblemDetails.`,
  ),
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
    "Docker Compose",
  ],
  backendTests: commerceBackendTests,
  frontendTests: commerceFrontendTests,
};
