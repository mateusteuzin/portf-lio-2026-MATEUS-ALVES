"use client";

import { useEffect, useRef, useState } from "react";

export default function PortfolioEffects() {
  const [commandOpen, setCommandOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const compactViewport = window.matchMedia("(max-width: 900px)").matches;
    const revealTargets = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".section-heading, .project, .github-banner, .service-card, .about-profile, .about-copy, .process-grid > div, .contact > *:not(.contact-grid)"
      )
    );

    const updateScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
      root.classList.toggle("page-scrolled", window.scrollY > 24);
    };

    const updatePointer = (event: PointerEvent) => {
      root.style.setProperty("--pointer-x", `${event.clientX}px`);
      root.style.setProperty("--pointer-y", `${event.clientY}px`);
    };

    let observer: IntersectionObserver | undefined;
    const cardCleanups: Array<() => void> = [];
    const navCleanups: Array<() => void> = [];
    let cursorFrame = 0;
    let scrollFrame = 0;

    if (!reducedMotion && !compactViewport) {
      revealTargets.forEach((element, index) => {
        element.classList.add("reveal-ready");
        element.style.setProperty("--reveal-delay", `${(index % 4) * 70}ms`);
      });

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
      );

      revealTargets.forEach((element) => observer?.observe(element));
      window.addEventListener("pointermove", updatePointer, { passive: true });

      if (finePointer) {
        const cursorDot = cursorDotRef.current;
        const cursorRing = cursorRingRef.current;
        const spotlightCards = Array.from(
          document.querySelectorAll<HTMLElement>(".magic-card")
        );
        const tiltCards = Array.from(
          document.querySelectorAll<HTMLElement>(".project-visual")
        );

        root.classList.add("custom-cursor-enabled");

        let targetX = -120;
        let targetY = -120;
        let ringX = -120;
        let ringY = -120;

        const trackCursor = (event: PointerEvent) => {
          targetX = event.clientX;
          targetY = event.clientY;
          cursorDot?.classList.add("is-visible");
          cursorRing?.classList.add("is-visible");
          if (cursorDot) {
            cursorDot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
          }
        };

        const hideCursor = (event: PointerEvent) => {
          if (!event.relatedTarget) {
            cursorDot?.classList.remove("is-visible");
            cursorRing?.classList.remove("is-visible");
          }
        };

        const animateCursor = () => {
          ringX += (targetX - ringX) * 0.18;
          ringY += (targetY - ringY) * 0.18;
          if (cursorRing) {
            cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
          }
          cursorFrame = window.requestAnimationFrame(animateCursor);
        };

        window.addEventListener("pointermove", trackCursor, { passive: true });
        window.addEventListener("pointerout", hideCursor);
        cursorFrame = window.requestAnimationFrame(animateCursor);
        cardCleanups.push(() => {
          window.removeEventListener("pointermove", trackCursor);
          window.removeEventListener("pointerout", hideCursor);
          window.cancelAnimationFrame(cursorFrame);
          root.classList.remove("custom-cursor-enabled");
        });

        const interactiveElements = Array.from(
          document.querySelectorAll<HTMLElement>("a, button, .tech-card")
        );

        interactiveElements.forEach((element) => {
          const activateCursor = () => cursorRing?.classList.add("is-active");
          const deactivateCursor = () => cursorRing?.classList.remove("is-active");
          element.addEventListener("pointerenter", activateCursor);
          element.addEventListener("pointerleave", deactivateCursor);
          cardCleanups.push(() => {
            element.removeEventListener("pointerenter", activateCursor);
            element.removeEventListener("pointerleave", deactivateCursor);
          });
        });

        tiltCards.forEach((card) => {
          const showProjectLabel = () => cursorRing?.classList.add("is-project");
          const hideProjectLabel = () => cursorRing?.classList.remove("is-project");
          card.addEventListener("pointerenter", showProjectLabel);
          card.addEventListener("pointerleave", hideProjectLabel);
          cardCleanups.push(() => {
            card.removeEventListener("pointerenter", showProjectLabel);
            card.removeEventListener("pointerleave", hideProjectLabel);
          });
        });

        const magneticElements = Array.from(
          document.querySelectorAll<HTMLElement>(
            ".header-cta, .primary-contact, .circle-link"
          )
        );

        magneticElements.forEach((element) => {
          const moveMagnet = (event: PointerEvent) => {
            const rect = element.getBoundingClientRect();
            const x = (event.clientX - (rect.left + rect.width / 2)) * 0.16;
            const y = (event.clientY - (rect.top + rect.height / 2)) * 0.16;
            element.style.setProperty("translate", `${x}px ${y}px`);
          };
          const resetMagnet = () => element.style.setProperty("translate", "0 0");
          element.addEventListener("pointermove", moveMagnet, { passive: true });
          element.addEventListener("pointerleave", resetMagnet);
          cardCleanups.push(() => {
            element.removeEventListener("pointermove", moveMagnet);
            element.removeEventListener("pointerleave", resetMagnet);
          });
        });

        spotlightCards.forEach((card) => {
          const moveSpotlight = (event: PointerEvent) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty("--card-x", `${event.clientX - rect.left}px`);
            card.style.setProperty("--card-y", `${event.clientY - rect.top}px`);
          };
          card.addEventListener("pointermove", moveSpotlight, { passive: true });
          cardCleanups.push(() => card.removeEventListener("pointermove", moveSpotlight));
        });

        tiltCards.forEach((card) => {
          const moveTilt = (event: PointerEvent) => {
            const rect = card.getBoundingClientRect();
            const horizontal = (event.clientX - rect.left) / rect.width - 0.5;
            const vertical = (event.clientY - rect.top) / rect.height - 0.5;
            card.style.setProperty("--tilt-x", `${vertical * -5}deg`);
            card.style.setProperty("--tilt-y", `${horizontal * 7}deg`);
          };
          const resetTilt = () => {
            card.style.setProperty("--tilt-x", "0deg");
            card.style.setProperty("--tilt-y", "0deg");
          };
          card.addEventListener("pointermove", moveTilt, { passive: true });
          card.addEventListener("pointerleave", resetTilt);
          cardCleanups.push(() => {
            card.removeEventListener("pointermove", moveTilt);
            card.removeEventListener("pointerleave", resetTilt);
          });
        });
      }
    } else {
      revealTargets.forEach((element) => element.classList.add("is-visible"));
    }

    const navSections = Array.from(
      document.querySelectorAll<HTMLElement>(
        "#inicio, #projetos, #servicos, #sobre, #contato"
      )
    );
    const navLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(
        '.desktop-nav a[href^="#"], .mobile-dock a[href^="#"], .section-rail a[href^="#"], .circle-link[href^="#"]'
      )
    );

    const setCurrentSection = (sectionId: string) => {
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute("href") === `#${sectionId}`;
        link.classList.toggle("is-current", isCurrent);
        if (isCurrent) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };

    const updateCurrentSection = () => {
      const marker = window.innerHeight * (compactViewport ? 0.38 : 0.34);
      let currentSection = navSections[0]?.id ?? "inicio";

      navSections.forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) {
          currentSection = section.id;
        }
      });

      setCurrentSection(currentSection);
    };

    const scheduleViewportUpdate = () => {
      if (scrollFrame) return;
      scrollFrame = window.requestAnimationFrame(() => {
        updateScroll();
        updateCurrentSection();
        scrollFrame = 0;
      });
    };

    navLinks.forEach((link) => {
      const handleNavigation = (event: MouseEvent) => {
        const targetId = link.getAttribute("href")?.slice(1);
        if (!targetId) return;

        setCurrentSection(targetId);

        // Own the hero CTA navigation so an interrupted native smooth-scroll
        // cannot leave the page feeling locked, especially on touch devices.
        if (link.classList.contains("circle-link")) {
          const target = document.getElementById(targetId);
          if (!target) return;
          event.preventDefault();
          target.scrollIntoView({
            behavior: compactViewport || reducedMotion ? "auto" : "smooth",
            block: "start",
          });
          window.history.replaceState(null, "", `#${targetId}`);
        }
      };
      link.addEventListener("click", handleNavigation);
      navCleanups.push(() => link.removeEventListener("click", handleNavigation));
    });

    updateScroll();
    updateCurrentSection();
    window.addEventListener("scroll", scheduleViewportUpdate, { passive: true });
    window.addEventListener("resize", scheduleViewportUpdate, { passive: true });

    return () => {
      observer?.disconnect();
      cardCleanups.forEach((cleanup) => cleanup());
      navCleanups.forEach((cleanup) => cleanup());
      window.cancelAnimationFrame(scrollFrame);
      window.removeEventListener("scroll", scheduleViewportUpdate);
      window.removeEventListener("resize", scheduleViewportUpdate);
      window.removeEventListener("pointermove", updatePointer);
    };
  }, []);

  useEffect(() => {
    const handleKeyboard = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((current) => !current);
      }
      if (commandOpen && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
        event.preventDefault();
        const items = Array.from(
          document.querySelectorAll<HTMLAnchorElement>(".command-list a")
        );
        const currentIndex = items.indexOf(document.activeElement as HTMLAnchorElement);
        const direction = event.key === "ArrowDown" ? 1 : -1;
        const nextIndex = (currentIndex + direction + items.length) % items.length;
        items[nextIndex]?.focus();
      }
      if (event.key === "Escape") setCommandOpen(false);
    };

    document.body.classList.toggle("command-open", commandOpen);
    if (commandOpen) {
      window.requestAnimationFrame(() => {
        document.querySelector<HTMLAnchorElement>(".command-list a")?.focus();
      });
    }
    window.addEventListener("keydown", handleKeyboard);
    return () => {
      document.body.classList.remove("command-open");
      window.removeEventListener("keydown", handleKeyboard);
    };
  }, [commandOpen]);

  return (
    <>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <div ref={cursorDotRef} className="custom-cursor-dot" aria-hidden="true" />
      <div ref={cursorRingRef} className="custom-cursor-ring" aria-hidden="true">
        <span>Ver projeto</span>
      </div>
      <nav className="section-rail" aria-label="Progresso da página">
        <a href="#inicio"><span>01</span><b>Início</b></a>
        <a href="#projetos"><span>02</span><b>Projetos</b></a>
        <a href="#servicos"><span>03</span><b>Serviços</b></a>
        <a href="#sobre"><span>04</span><b>Sobre</b></a>
        <a href="#contato"><span>05</span><b>Contato</b></a>
      </nav>
      <button
        className="command-trigger"
        type="button"
        aria-haspopup="dialog"
        aria-expanded={commandOpen}
        onClick={() => setCommandOpen(true)}
      >
        <span aria-hidden="true">⌘</span>
        Navegação rápida
        <kbd>Ctrl K</kbd>
      </button>
      {commandOpen && (
        <div className="command-backdrop" onMouseDown={() => setCommandOpen(false)}>
          <div
            className="command-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Navegação rápida"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="command-head">
              <div>
                <span className="command-dot" />
                Ir para
              </div>
              <button type="button" onClick={() => setCommandOpen(false)} aria-label="Fechar">
                Esc
              </button>
            </div>
            <div className="command-list">
              <a href="#projetos" onClick={() => setCommandOpen(false)}>
                <span>01</span><strong>Projetos selecionados</strong><small>Ver trabalhos</small>
              </a>
              <a href="#servicos" onClick={() => setCommandOpen(false)}>
                <span>02</span><strong>Serviços</strong><small>Como posso ajudar</small>
              </a>
              <a href="#sobre" onClick={() => setCommandOpen(false)}>
                <span>03</span><strong>Sobre mim</strong><small>Perfil e tecnologias</small>
              </a>
              <a href="#contato" onClick={() => setCommandOpen(false)}>
                <span>04</span><strong>Solicitar orçamento</strong><small>Iniciar conversa</small>
              </a>
              <a href="https://github.com/mateusteuzin" target="_blank" rel="noreferrer">
                <span>05</span><strong>GitHub</strong><small>Abrir perfil ↗</small>
              </a>
            </div>
            <p className="command-tip">Use ↑ ↓ para explorar · Enter para abrir</p>
          </div>
        </div>
      )}
    </>
  );
}
