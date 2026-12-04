import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import Desktop from "./Desktop";
import Mobile from "./Mobile";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "./design.css";

const targets: Record<string, [string, string]> = {
  "Início": ["1:18", "1:183"],
  "Proprietários": ["1:41", "1:207"],
  "Para Proprietários": ["1:41", "1:207"],
  "Consultoria": ["1:62", "1:281"],
  "Contato": ["1:129", "1:397"],
  "Fale Conosco": ["1:129", "1:397"],
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  function navigate(label: string) {
    const target = targets[label];
    if (!target) return;
    const id = target[width < 768 ? 1 : 0];
    document.querySelector(`[data-node-id="${id}"]`)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }

  useEffect(() => {
    const links = document.querySelectorAll('[data-name="nav-links"] p, [data-node-id="1:144"], [data-node-id="1:146"], [data-node-id="1:147"], [data-node-id="1:148"]');
    links.forEach((node) => {
      const el = node as HTMLElement;
      if (!targets[el.textContent?.trim() || ""]) return;
      el.classList.add("nav-action");
      el.setAttribute("role", "link");
      el.tabIndex = 0;
    });
    const menu = document.querySelector<HTMLElement>('[data-name="hamburger-button"]');
    if (menu) {
      menu.setAttribute("role", "button");
      menu.setAttribute("aria-label", "Abrir menu");
      menu.tabIndex = 0;
      menu.classList.add("nav-action");
    }
  }, []);

  useEffect(() => {
    document.querySelector('[data-name="hamburger-button"]')?.setAttribute("aria-expanded", String(menuOpen));
  }, [menuOpen]);

  function handleClick(event: React.MouseEvent) {
    const el = (event.target as HTMLElement).closest<HTMLElement>(".nav-action, [data-name='hamburger-button']");
    if (!el) return;
    if (el.dataset.name === "hamburger-button") setMenuOpen((open) => !open);
    else navigate(el.textContent?.trim() || "");
  }

  function handleKey(event: React.KeyboardEvent) {
    if ((event.key === "Enter" || event.key === " ") && (event.target as HTMLElement).classList.contains("nav-action")) {
      event.preventDefault();
      const el = event.target as HTMLElement;
      if (el.dataset.name === "hamburger-button") setMenuOpen((open) => !open);
      else navigate(el.textContent?.trim() || "");
    }
  }

  return <div onClick={handleClick} onKeyDown={handleKey}>
    <div className="desktop-view" style={{ "--scale": Math.min(1, width / 1440) } as React.CSSProperties}><Desktop /></div>
    <div className="mobile-view">
      <Mobile />
      {menuOpen && <nav className="mobile-menu" aria-label="Navegação">
        {["Início", "Proprietários", "Consultoria", "Contato"].map((label) => <button key={label} onClick={() => navigate(label)}>{label}</button>)}
      </nav>}
    </div>
  </div>;
}

createRoot(document.getElementById("root")!).render(<App />);
