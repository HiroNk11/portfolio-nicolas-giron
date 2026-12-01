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
      "Equipment rentals with availability checks, reservation state machines and a documented API for pickup and returns.",
      "Alquiler de equipos con control de disponibilidad, máquina de estados de reservas y API documentada para retiros y devoluciones.",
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
      "Python agent MVP with an isolated workspace, pytest patch validation, SHA-256 audit logs and a benchmark against a single-call baseline.",
      "MVP de agente Python con workspace aislado, validación de parches con pytest, logs SHA-256 y benchmark contra un baseline de una sola llamada.",
    ),
    stack: ["Python 3.11+", "pytest", "Sandbox", "Agent evaluation"],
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
      "Food ordering across an Expo storefront, React business panel and .NET API, with an interactive showcase and simulated payments.",
      "Pedidos de comida con tienda Expo, panel comercial React y API .NET, con demo interactiva y pagos simulados.",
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
