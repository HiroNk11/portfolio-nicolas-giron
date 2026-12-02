# Nicolás Girón — Portfolio de ingeniería

[English](README.md) · [Español](README.es.md)

Portfolio bilingüe basado en datos para un Ingeniero en Sistemas Informáticos y Software / AI Product Engineer de Buenos Aires, Argentina. Proyecto independiente de las aplicaciones, construido con React, TypeScript, Vite y Tailwind CSS.

**[Ver sitio publicado](https://hironk11.github.io/portfolio-nicolas-giron/)**

## Ejecutar localmente

Requiere Node.js 22.12+; la suite completa fue validada con Node 24.18.0 y npm.

```sh
npm ci
npm run dev
```

Abrir la URL indicada por Vite. La salida de producción es `dist/`, completamente estática: no requiere backend, base de datos, API key ni secretos.

## Mantener el contenido

- `src/data/profile.ts`: identidad, interfaz EN/ES, experiencia, formación, tecnologías, etapas de ComercioPedidos, galería y métricas.
- `src/data/projects.ts`: tarjetas tipadas, categorías, descripciones, stacks y enlaces verificados.
- `src/components/`: componentes reutilizables y CV imprimible.
- `src/lib/assets.ts`: rutas de recursos según la base de despliegue de Vite.
- `public/projects/`: capturas reales tomadas de los repositorios de las aplicaciones.

El idioma inicial es inglés. El selector EN/ES traduce la interfaz, actualiza idioma/descripción del documento y conserva la preferencia localmente. No se utiliza seguimiento ni se solicitan fuentes a terceros; se respeta la preferencia de movimiento reducido.

### Contacto y CV

Contacto público: **nicolaseduardogiron@gmail.com**. Aparece en el sitio y en ambos CVs. Las certificaciones UTN se incluyen en ambos idiomas: Técnico en Redes de Datos (2014) y Técnico en Reparación de PC (2013).

Los PDF EN/ES se generan desde el mismo contenido TypeScript. `/?view=resume` abre la vista de impresión en el idioma seleccionado. Después de modificar el contenido:

```sh
# Terminal 1
npm run dev -- --host 127.0.0.1 --port 4180 --strictPort
# Terminal 2; requiere Chrome instalado
npm run test:browser
```

Volver a compilar para actualizar los PDF de `dist/`. Si Chrome no está instalado, instalarlo o adaptar `channel` en el script a un navegador Chromium de Playwright disponible.

## Evidencia técnica

ComercioPedidos reúne seis etapas: contratos y seguridad, clientes React/Expo resilientes, inventario transaccional, borradores IA con validación determinística, reportes y pagos/comprobantes. Incluye además Docker Compose, sondas de salud, correlación y límites de solicitudes. Sus **189 pruebas backend y 25 pruebas del núcleo de clientes** pertenecen a esa aplicación, no a la suite de este portfolio. Son evidencia documentada, no una afirmación de que se ejecutan desde este sitio.

Las demos utilizan datos ficticios; los pagos son simulados y los comprobantes no fiscales. RBAC/ITGC registra solicitudes en memoria, sin aprovisionamiento real de cuentas. [incident-triage-agent](https://github.com/HiroNk11/incident-triage-agent) tiene 28 pruebas en CI para Python 3.11–3.13; su evaluación offline determinística verifica el pipeline agente/baseline, no el rendimiento de reparación de un LLM. RentaEquipos se presenta como .NET 10 / EF Core 10 según sus archivos actuales.

## Validación

```sh
npm run lint
npx tsc --noEmit
npm test
npm run build
npm run format:check
```

Vitest y React Testing Library cubren secciones, traducción/persistencia EN/ES, almacenamiento bloqueado o preferencias no admitidas, filtros, galería, navegación, etapas, contacto y CV.

Con el servidor en el puerto 4180, ejecutar `npm run test:browser`. Playwright/Chrome revisa **1440×1080 y 375×812**, escala 1, filtros, navegación móvil, imágenes, anclas, PDF, consola y reglas axe WCAG A/AA en ambos idiomas. Produce `docs/browser-validation.json`, capturas en `docs/screenshots/` y los CVs A4 de una página. `PORTFOLIO_URL` permite otra URL. Detener Vite con Ctrl+C al terminar.

Los controles automatizados complementan la revisión manual de teclado y diseño; no sustituyen una auditoría completa de accesibilidad.

## Despliegue

### Vercel

Importar el proyecto, seleccionar Vite, `npm run build` y salida `dist`. Un despliegue en raíz no requiere variables adicionales.

### GitHub Pages

[Sitio activo](https://hironk11.github.io/portfolio-nicolas-giron/). `.github/workflows/deploy.yml` despliega en cada push a `main` y admite ejecución manual. Pages utiliza **GitHub Actions** como origen.

El workflow usa `npm ci`, Node 20 (20.19+), `VITE_BASE_PATH=/portfolio-nicolas-giron/`, artefacto `dist/` y las acciones oficiales de Pages. El job de despliegue tiene `pages: write` e `id-token: write`; la lectura del código es de solo lectura y los despliegues se serializan.

Para toda la suite local se recomienda Node 24.18+, porque las herramientas de pruebas/navegador requieren versiones más recientes. El despliegue Node 20 puede informar advertencias de motores al instalar dependencias de desarrollo; no ejecuta esas herramientas incompatibles, sino TypeScript y el build de producción. Consultar Actions para el resultado efectivo.

```powershell
$env:VITE_BASE_PATH='/portfolio-nicolas-giron/'
npm run build
Remove-Item Env:VITE_BASE_PATH
```

En POSIX: `VITE_BASE_PATH=/portfolio-nicolas-giron/ npm run build`. Imágenes, fuentes, PDF y chunks respetan la base configurada. No se requiere router ni reescritura del servidor. La base predeterminada `/` sirve para desarrollo y despliegues en raíz. No se necesitan secretos de despliegue.

## Evidencia visual y reportes

- [Escritorio](docs/screenshots/portfolio-1440x1080.png) y [móvil](docs/screenshots/portfolio-375x812.png).
- [Caso de estudio](docs/screenshots/case-study-desktop.png).
- Página completa: [escritorio](docs/screenshots/portfolio-1440-full.png) y [móvil](docs/screenshots/portfolio-375-full.png).
- [Publicación del perfil](PROFILE_PUBLICATION_REPORT.md), [ejecución inicial](NIGHT_RUN_REPORT.md) y [fuentes del contenido](docs/content-sources.md).

Los reportes de respaldo conservan su idioma original. Las capturas de las aplicaciones mantienen los textos de sus interfaces reales, con captions EN/ES en el portfolio.

## FinOps / Costos

[Default-safe external services, offline operation and hosting limits / Proveedores externos, ejecución offline y límites de hosting](FINOPS.md).
