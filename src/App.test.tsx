import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it, vi } from "vitest";
import App from "./App";
beforeEach(() => {
  localStorage.clear();
  window.history.replaceState({}, "", "/");
});
it("renders all sections and verified engineering evidence", () => {
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Software that works.",
  );
  for (const name of [
    "From order to evidence.",
    "Different problems. Same rigor.",
    "A broader view of the system.",
    "Build with intention.",
  ])
    expect(screen.getByRole("heading", { name })).toBeInTheDocument();
  expect(screen.getByText("189")).toBeInTheDocument();
  expect(screen.getAllByTestId("project-card")).toHaveLength(5);
});
it("switches to Spanish, translates navigation and persists preference", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole("button", { name: "ES" }));
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Software que funciona.",
  );
  expect(
    screen.getByRole("heading", { name: "Del pedido a la evidencia." }),
  ).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "Proyectos" })).toHaveAttribute(
    "href",
    "#work",
  );
  expect(document.documentElement.lang).toBe("es");
  expect(localStorage.getItem("portfolio-language")).toBe("es");
  await user.click(screen.getByRole("button", { name: "EN" }));
  expect(document.documentElement.lang).toBe("en");
});
it("filters projects and preserves the featured case", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole("button", { name: "Security & audit" }));
  expect(screen.getAllByTestId("project-card")).toHaveLength(1);
  expect(
    screen.getByRole("heading", { name: "RBAC / ITGC" }),
  ).toBeInTheDocument();
  expect(
    screen.queryByRole("heading", { name: "BurgerPedidos" }),
  ).not.toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "From order to evidence." }),
  ).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "AI & automation" }));
  expect(
    within(screen.getByTestId("project-card")).getByRole("link", {
      name: "View source",
    }),
  ).toHaveAttribute(
    "href",
    "https://github.com/HiroNk11/incident-triage-agent",
  );
  expect(
    within(screen.getByTestId("project-card")).getByText(
      /28 tests pass in CI on Python 3.11–3.13/,
    ),
  ).toBeInTheDocument();
  expect(
    screen.queryByText("Local MVP · source not yet published"),
  ).not.toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "All projects" }));
  expect(screen.getAllByTestId("project-card")).toHaveLength(5);
});
it("switches gallery snapshots and accessible captions", async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole("button", { name: "Payments" }));
  expect(
    screen.getByRole("img", {
      name: "Simulated payment flow, payment status and downloadable PDF evidence.",
    }),
  ).toHaveAttribute("src", "/projects/07-payments-and-receipts.png");
});
it("restores Spanish and the matching CV", () => {
  localStorage.setItem("portfolio-language", "es");
  render(<App />);
  expect(screen.getByRole("link", { name: "Descargar CV" })).toHaveAttribute(
    "href",
    "/cv-nicolas-giron-es.pdf",
  );
});
it("recovers safely from an unsupported language preference", () => {
  localStorage.setItem("portfolio-language", "fr");
  render(<App />);
  expect(screen.getByRole("button", { name: "EN" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});
it("provides the professional email and genuine contact links", () => {
  render(<App />);
  expect(screen.getAllByRole("link", { name: "LinkedIn" })[0]).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/nicolas-giron11/",
  );
  expect(screen.getByRole("link", { name: "Send email" })).toHaveAttribute(
    "href",
    "mailto:nicolaseduardogiron@gmail.com",
  );
  expect(
    screen.getByRole("link", { name: "nicolaseduardogiron@gmail.com" }),
  ).toHaveAttribute("href", "mailto:nicolaseduardogiron@gmail.com");
  expect(
    screen.queryByText("For email contact, send me a message on LinkedIn."),
  ).not.toBeInTheDocument();
});
it("shows exact UTN qualifications in both languages", async () => {
  const user = userEvent.setup();
  render(<App />);
  expect(
    screen.getByRole("heading", { name: "Data Networks Technician" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "PC Repair Technician" }),
  ).toBeInTheDocument();
  expect(screen.getByText("2014")).toBeInTheDocument();
  expect(screen.getByText("2013")).toBeInTheDocument();
  expect(
    screen.getAllByText("National Technological University (UTN)"),
  ).toHaveLength(2);
  await user.click(screen.getByRole("button", { name: "ES" }));
  expect(
    screen.getByRole("heading", { name: "Técnico en Redes de Datos" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Técnico en Reparación de PC" }),
  ).toBeInTheDocument();
  expect(
    screen.getAllByText("Universidad Tecnológica Nacional (UTN)"),
  ).toHaveLength(2);
});
it("includes email and exact qualifications in the printable resume", () => {
  window.history.replaceState({}, "", "/?view=resume");
  render(<App />);
  expect(
    screen.getByRole("link", { name: "nicolaseduardogiron@gmail.com" }),
  ).toHaveAttribute("href", "mailto:nicolaseduardogiron@gmail.com");
  expect(
    screen.getByText(/Data Networks Technician.*2014/),
  ).toBeInTheDocument();
  expect(screen.getByText(/PC Repair Technician.*2013/)).toBeInTheDocument();
});
it("opens navigation and closes it with Escape", async () => {
  const user = userEvent.setup();
  render(<App />);
  const menu = screen.getByRole("button", { name: "Menu" });
  await user.click(menu);
  expect(menu).toHaveAttribute("aria-expanded", "true");
  await user.keyboard("{Escape}");
  expect(menu).toHaveAttribute("aria-expanded", "false");
});
it("prints a resume from the canonical data", () => {
  window.history.replaceState({}, "", "/?view=resume");
  render(<App />);
  expect(
    screen.getByRole("heading", { level: 1, name: "Nicolás Girón" }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("heading", { name: "Professional profile" }),
  ).toBeInTheDocument();
  expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
});

it("remains usable when browser storage is unavailable", () => {
  const getter = vi
    .spyOn(Storage.prototype, "getItem")
    .mockImplementation(() => {
      throw new Error("Storage unavailable");
    });
  const setter = vi
    .spyOn(Storage.prototype, "setItem")
    .mockImplementation(() => {
      throw new Error("Storage unavailable");
    });
  try {
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Software that works.",
    );
  } finally {
    getter.mockRestore();
    setter.mockRestore();
  }
});
it("exposes the engineering detail behind each stage", async () => {
  const user = userEvent.setup();
  render(<App />);
  const summary = screen.getByText("Payments & evidence");
  const details = summary.closest("details");
  expect(details).not.toHaveAttribute("open");
  await user.click(summary);
  expect(details).toHaveAttribute("open");
  expect(
    within(details!).getByText(/HMAC-SHA256 webhook verification/),
  ).toBeVisible();
});
