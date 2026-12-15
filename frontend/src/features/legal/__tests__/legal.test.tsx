import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { renderMarkdown } from "../markdown";
import {
  LegalLinks,
  PrivacyPolicyPage,
  TermsOfUsePage,
} from "../pages/LegalPage";
import TermsAcceptanceCheckbox from "../components/TermsAcceptanceCheckbox";
import privacyPolicy from "../content/politica-de-privacidade.md?raw";
import termsOfUse from "../content/termos-de-uso.md?raw";

const inRouter = (node: React.ReactNode) =>
  render(<MemoryRouter>{node}</MemoryRouter>);

describe("renderMarkdown", () => {
  it("renders headings, lists, tables, emphasis and links", () => {
    inRouter(
      <div>
        {renderMarkdown(
          [
            "# Título",
            "",
            "Um **negrito**, um *itálico* e um [link](/termos).",
            "",
            "- item um",
            "- item dois",
            "",
            "1. primeiro",
            "2. segundo",
            "",
            "| A | B |",
            "| --- | --- |",
            "| c1 | c2 |",
          ].join("\n"),
        )}
      </div>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: "Título" }),
    ).toBeDefined();
    expect(screen.getByText("negrito").tagName).toBe("STRONG");
    expect(screen.getByText("itálico").tagName).toBe("EM");
    expect(
      screen.getByRole("link", { name: "link" }).getAttribute("href"),
    ).toBe("/termos");
    expect(screen.getAllByRole("list")).toHaveLength(2);
    expect(screen.getByRole("columnheader", { name: "A" })).toBeDefined();
    expect(screen.getByRole("cell", { name: "c2" })).toBeDefined();
  });

  it("reads underscore emphasis, the spelling Prettier writes", () => {
    inRouter(
      <div>
        {renderMarkdown("Copiar em massa (_scraping_), snake_case_word.")}
      </div>,
    );

    expect(screen.getByText("scraping").tagName).toBe("EM");
    expect(screen.getByText(/snake_case_word/)).toBeDefined();
  });

  it("highlights the fields still to be filled in", () => {
    inRouter(<div>{renderMarkdown("Contato: [PREENCHER: e-mail].")}</div>);

    const marks = screen.getAllByTestId("legal-placeholder");
    expect(marks).toHaveLength(1);
    expect(marks[0].textContent).toBe("[PREENCHER: e-mail]");
  });

  it("opens an external link in a new tab", () => {
    inRouter(
      <div>{renderMarkdown("Veja [ANPD](https://www.gov.br/anpd).")}</div>,
    );

    const link = screen.getByRole("link", { name: "ANPD" });
    expect(link.getAttribute("target")).toBe("_blank");
    expect(link.getAttribute("rel")).toBe("noreferrer");
  });
});

describe("the legal documents", () => {
  it.each([
    ["privacy policy", privacyPolicy],
    ["terms of use", termsOfUse],
  ])("the %s carries the same version as the backend", (_name, source) => {
    // `backend/app/core/legal.py` stamps this value on every acceptance.
    expect(source).toContain("**Versão:** 2026-12-15");
  });

  it("the privacy policy explains why the CPF is collected", () => {
    expect(privacyPolicy).toContain("## 3. Por que usamos o CPF");
  });
});

describe("the legal pages", () => {
  it("renders the privacy policy and links to the terms", () => {
    render(
      <MemoryRouter initialEntries={["/privacidade"]}>
        <Routes>
          <Route path="/privacidade" element={<PrivacyPolicyPage />} />
          <Route path="/termos" element={<TermsOfUsePage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Política de Privacidade do APRAS",
      }),
    ).toBeDefined();
    expect(document.title).toContain("Política de Privacidade");

    fireEvent.click(screen.getAllByRole("link", { name: "Termos de Uso" })[0]);

    expect(
      screen.getByRole("heading", { level: 1, name: "Termos de Uso do APRAS" }),
    ).toBeDefined();
  });

  it("LegalLinks points at both documents", () => {
    inRouter(<LegalLinks />);

    expect(
      screen
        .getByRole("link", { name: "Política de Privacidade" })
        .getAttribute("href"),
    ).toBe("/privacidade");
    expect(
      screen.getByRole("link", { name: "Termos de Uso" }).getAttribute("href"),
    ).toBe("/termos");
  });
});

describe("TermsAcceptanceCheckbox", () => {
  it("is required and reports its state", () => {
    let checked = false;
    inRouter(
      <TermsAcceptanceCheckbox
        id="t"
        checked={false}
        onChange={(value) => {
          checked = value;
        }}
      />,
    );

    const box = screen.getByRole("checkbox");
    expect((box as HTMLInputElement).required).toBe(true);
    fireEvent.click(box);
    expect(checked).toBe(true);
    for (const link of screen.getAllByRole("link")) {
      expect(link.getAttribute("target")).toBe("_blank");
    }
  });
});
