"use client";

import type { MouseEvent } from "react";

const links = [
  { number: "01", label: "Projetos", target: "projetos" },
  { number: "02", label: "Serviços", target: "servicos" },
  { number: "03", label: "Sobre", target: "sobre" },
  { number: "04", label: "Contato", target: "contato" },
];

export default function MobileDock() {
  const navigate = (event: MouseEvent<HTMLAnchorElement>, targetId: string) => {
    event.preventDefault();
    const target = document.getElementById(targetId);
    if (!target) return;

    document.body.classList.remove("command-open");
    const headerOffset = 84;
    const destination = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - headerOffset,
    );

    window.scrollTo({ top: destination, behavior: "auto" });
    window.history.replaceState(null, "", `#${targetId}`);
    event.currentTarget.blur();
  };

  return (
    <nav className="mobile-dock" aria-label="Navegação rápida">
      {links.map((link) => (
        <a
          href={`#${link.target}`}
          key={link.target}
          onClick={(event) => navigate(event, link.target)}
        >
          <span>{link.number}</span>
          {link.label}
        </a>
      ))}
    </nav>
  );
}
