# NIGHT RUN REPORT — portfolio-nicolas-giron

Fecha: **1 de diciembre de 2026**, Buenos Aires. Alcance: proyecto nuevo e independiente, implementación local, sin despliegue ni modificaciones en los repositorios de aplicaciones.

> Actualización posterior: el email y las certificaciones exactas de UTN ya fueron incorporados. Ver `PROFILE_PUBLICATION_REPORT.md` para la validación y publicación posteriores. Los pendientes y conteos de este reporte describen la ejecución inicial.

## Resultado

Portfolio completo con React, TypeScript estricto, Vite y Tailwind CSS. Inglés por defecto y español con preferencia persistida. Tema oscuro de alto contraste, Inter y JetBrains Mono autoalojadas, navegación responsive y respeto por movimiento reducido. Sin backend, analytics, formularios ficticios ni librerías de gráficos/animación.

El contenido editable está centralizado en `src/data/profile.ts` y `src/data/projects.ts`. Componentes reutilizables separados para tarjetas, enlaces externos y CV; resolución de assets compatible con el base path de Vite.

## Checkpoints ejecutados en orden

| Checkpoint             | Entregado                                                                                                                         | Puerta de validación antes de continuar                                                   |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| 1 — Scaffold           | Vite + React TS, Tailwind, ESLint, Vitest, RTL, datos tipados y configuración inicial                                             | Lint, 1 test de renderizado y build correctos                                             |
| 2 — Contenido y diseño | Hero, caso ComercioPedidos, seis etapas, galería, cinco proyectos complementarios, experiencia, formación, stack y contacto EN/ES | Lint, prueba de renderizado y build correctos                                             |
| 3 — Calidad            | Pruebas de idioma/filtros/galería/navegación/contacto/CV y validación responsive con Chrome                                       | 9 tests, lint, TypeScript y build correctos; cuatro auditorías axe sin incidencias        |
| 4 — Entrega            | Capturas finales, CVs EN/ES de una página, documentación, reporte y regresión ampliada                                            | 11 tests y todos los checks finales en verde; evidencia en `docs/browser-validation.json` |

No se avanzó a la implementación del checkpoint siguiente con compilación o pruebas fallidas. Los fallos encontrados se corrigieron y se repitieron las verificaciones afectadas.

## Contenido construido

- Identidad de Nicolás Girón como Systems Engineer / Software & AI Product Engineer, ubicación y conexión entre desarrollo y experiencia en controles IT.
- Caso destacado ComercioPedidos: seguridad JWT/OIDC/RBAC y RFC 7807; UX resiliente; inventario transaccional con concurrencia optimista y auditoría; borradores IA con validación determinística y fallback; idempotencia/outbox firmado para n8n; reportes y exportaciones protegidas; Checkout Pro y comprobantes PDF no fiscales.
- Métricas de ComercioPedidos: **177 tests backend** y **25 tests de núcleo frontend**. Son evidencia del proyecto fuente, no el conteo de pruebas de este portfolio ni una nueva ejecución de su backend.
- Galería real con catálogo, borrador IA, reportes y pagos. Imágenes ampliables, captions bilingües y selector accesible.
- Selección filtrable: RentaEquipos, RBAC/ITGC, incident-triage-agent, BurgerPedidos y Sistema de Turnos.
- Experiencia EY 2023–2026, análisis de datos freelance 2022–2023 y soporte de infraestructura 2021–2022; títulos UAI y referencia general a certificaciones UTN.
- Contacto real por LinkedIn y GitHub; CV visible y descargable en ambos idiomas, generado desde los mismos datos.

## Decisiones respaldadas por las fuentes

1. **RentaEquipos usa actualmente .NET 10 / EF Core 10** según los `.csproj` locales. Se corrigió la referencia antigua a .NET 8 del pedido para evitar discrepancias.
2. **RBAC/ITGC es una API en memoria** para solicitudes de acceso, validación SoD e historial enlazado por hash. No se presenta como aprovisionamiento de cuentas implementado.
3. **incident-triage-agent existe como MVP local**, inspeccionado en el workspace del 27 de noviembre. La consulta al repositorio público devolvió 404; se muestra sin inventar un enlace de código público.
4. **No hay email público verificado ni un CV original disponible.** `profile.email` permanece `null` y la UI indica contacto por LinkedIn. Se generaron dos CVs nuevos desde el perfil suministrado, sin agregar datos personales o certificaciones no informadas.
5. **Las demos públicas usan datos de ejemplo.** Se diferencia la demo de la implementación completa del repositorio; pagos simulados y comprobantes no fiscales.
6. **La concurrencia se describe como optimista**, sin afirmar una implementación SQL rowversion que no corresponde. Las reglas de dominio viven en Application; no se inventa un proyecto Domain separado.
7. **TypeScript 6** se eligió por compatibilidad real con typescript-eslint; el scaffold traía TypeScript 7. No se usó `--force` ni `--legacy-peer-deps`.

Más detalle en `docs/content-sources.md`.

## Validación final

| Comando / control      | Resultado                                                                                                  |
| ---------------------- | ---------------------------------------------------------------------------------------------------------- |
| `npm run lint`         | 0 errores, 0 warnings; ESLint + reglas de React Hooks y Refresh                                            |
| `npx tsc --noEmit`     | Sin errores; configuración raíz verifica código de aplicación, tests y Vite                                |
| `npm test`             | **11/11 tests** Vitest + React Testing Library                                                             |
| `npm run build`        | Build estático correcto, sin warnings                                                                      |
| `npm run format:check` | Formato consistente con Prettier                                                                           |
| Playwright / Chrome    | Escritorio 1440×1080 y móvil 375×812, device scale factor 1                                                |
| axe WCAG A/AA          | **4 auditorías**: EN/ES × desktop/mobile, 0 incidencias detectadas                                         |
| Consola                | 0 errores y 0 warnings durante la navegación verificada                                                    |
| Assets, anclas y CV    | Imágenes cargadas, destinos internos válidos y PDFs descargables con cabecera `%PDF`                       |
| Responsive             | Sin overflow horizontal en ambos tamaños e idiomas; menú móvil, filtros y selección de capturas operativos |
| CV                     | Dos PDFs A4 de una página; renderizados y revisados visualmente                                            |
| Enlaces públicos       | HTTP 200 para perfil GitHub, repositorio ComercioPedidos y las cuatro demos                                |

Las comprobaciones axe no equivalen a una certificación completa de accesibilidad. Se complementaron con revisión visual de escritorio/móvil, foco visible, semántica, navegación y movimiento reducido. LinkedIn conserva la URL exacta indicada por el usuario; sus restricciones de login/antibot no forman parte de la prueba local.

## Archivos y evidencias principales

- `src/data/profile.ts`, `src/data/projects.ts`: contenido y contratos tipados.
- `src/App.tsx`, `src/components/`, `src/lib/`, `src/index.css`: interfaz y presentación.
- `src/App.test.tsx`, `src/test/setup.ts`: suite de 11 pruebas.
- `scripts/validate-browser.mjs`: reproducción de capturas, auditorías y generación de CVs.
- `public/projects/`: siete capturas fuente reales, aproximadamente 0,8 MB en total; carga diferida salvo la vista principal.
- `public/cv-nicolas-giron.pdf`, `public/cv-nicolas-giron-es.pdf`: CVs generados EN/ES.
- `docs/screenshots/portfolio-1440x1080.png`: captura exacta desktop.
- `docs/screenshots/portfolio-375x812.png`: captura exacta mobile.
- `docs/screenshots/portfolio-1440-full.png`, `portfolio-375-full.png`: revisión de la página completa.
- `docs/screenshots/case-study-desktop.png`: detalle del caso de ingeniería.
- `docs/browser-validation.json`: resultados verificables de auditoría y fallos vacíos.
- `README.md`: ejecución, mantenimiento, pruebas, generación de CV y despliegue Vercel/GitHub Pages.

## Próximos pasos recomendados

1. Completar `profile.email` con un correo profesional confirmado si se desea contacto directo.
2. Incorporar nombres/fechas exactos de las certificaciones UTN y revisar el CV generado antes de compartirlo formalmente.
3. Publicar el MVP incident-triage-agent cuando esté listo y agregar su URL al objeto de proyecto.
4. Elegir Vercel, GitHub Pages o dominio propio y publicar el directorio `dist/` siguiendo el README. Esta ejecución no creó repositorios remotos ni desplegó el sitio.
5. Actualizar las métricas cuando cambie ComercioPedidos y regenerar los PDFs/capturas desde los scripts documentados.

El servidor utilizado para la revisión se detuvo al finalizar. No se incorporaron credenciales, tokens de desarrollo ni archivos de configuración de las aplicaciones existentes.
