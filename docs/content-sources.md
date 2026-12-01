# Content provenance

Reviewed on 2026-12-01.

| Content                             | Source / decision                                                                                                                                |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Identity, roles, dates and location | User-supplied professional profile; UAI degrees also cross-checked against HiroNk11 profile README                                               |
| UTN                                 | Exact user-supplied credentials: Técnico en Redes de Datos (2014) and Técnico en Reparación de PC (2013); Universidad Tecnológica Nacional (UTN) |
| ComercioPedidos                     | Local `work/comercio-etapa4` README and screenshots; [source](https://github.com/HiroNk11/Proyecto-BackEnd-BaseDeDatos-FrontEnd)                 |
| 177 backend / 25 client-core tests  | ComercioPedidos documentation and user-supplied Stage 6 metrics; not this site's Vitest count                                                    |
| Inventory concurrency               | Optimistic concurrency; no inaccurate SQL rowversion implementation claim                                                                        |
| Layering                            | Domain rules in Application; no invented separate Domain project                                                                                 |
| RentaEquipos                        | Local .csproj targets net10.0, EF Core packages 10.0.14; current code takes precedence over the older .NET 8 description                         |
| RBAC / ITGC                         | Local repository README: in-memory access requests, SoD, idempotency and hash-linked audit records; no account provisioning claim                |
| Incident triage                     | Local `2026-11-27/cer/outputs/incident-triage-agent/README.md`; public GitHub repository lookup returned 404, so no source button is rendered    |
| Project images                      | Original ComercioPedidos `docs/screenshots/` PNGs; existing local portfolio images for BurgerPedidos, RentaEquipos and Turnos                    |
| Contact email                       | User explicitly supplied nicolaseduardogiron@gmail.com for public display in the portfolio and PDFs                                              |
| Resume                              | New EN/ES print layouts generated from this project's canonical data; not an existing signed or externally verified CV                           |

HTTP HEAD returned 200 for the GitHub profile, ComercioPedidos repository and all four public demos during this run. LinkedIn uses the exact user-provided profile URL; login/anti-bot behavior is outside local link validation.

Screenshot UI text remains in Spanish because these are real captures from the applications, rather than translated mockups. Public showcases may expose a subset of the full repository capabilities. Payments are simulated; PDF receipts are non-fiscal.
