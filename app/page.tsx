import PortfolioEffects from "./portfolio-effects";

export const dynamic = "force-static";

const publicAsset = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

const projects = [
  {
    number: "01",
    title: "Wind Life Home",
    category: "Hospitalidade & experiências",
    description:
      "Site imersivo para hospedagem e kitesurf em Ilha do Guajiru, com apresentação de acomodações, experiências, preços, localização e conversão direta pelo WhatsApp.",
    href: "https://www.windlifeilha.com/",
    image: "/wind-life-preview.webp",
    tone: "ocean",
    label: "VIVE EL VIENTO",
    sublabel: "Ilha do Guajiru · Ceará",
    tags: ["Landing page", "Responsivo", "Conversão"],
  },
  {
    number: "02",
    title: "Kauanne Pontes",
    category: "Engenharia & arquitetura",
    description:
      "Portfólio técnico com projetos autorais, galerias, plantas, pacotes de serviço e páginas individuais — organizado para valorizar cada entrega e gerar orçamentos.",
    href: "https://kauanne-pontes-elevated-engineering.vercel.app/",
    image: "/kauanne-pontes-preview.webp",
    tone: "clay",
    label: "FORMA & FUNÇÃO",
    sublabel: "Projetos de engenharia",
    tags: ["Portfólio", "Galerias", "Arquitetura"],
  },
  {
    number: "03",
    title: "La Melanina",
    category: "Beleza & bem-estar",
    description:
      "Experiência digital elegante para um estúdio de bronzeamento, com apresentação dos serviços, prova social, dúvidas frequentes e jornada de agendamento.",
    href: "https://la-melanina.vercel.app/",
    image: "/la-melanina-preview.webp",
    tone: "melanin",
    label: "SUA MELHOR VERSÃO",
    sublabel: "Beleza · Cuidado · Confiança",
    tags: ["Site institucional", "Agendamento", "UX"],
  },
  {
    number: "04",
    title: "Fluxen",
    category: "Sistema de vendas & gestão",
    description:
      "Plataforma comercial para centralizar vendas, estoque, financeiro, clientes e relatórios em uma experiência simples, rápida e orientada por indicadores.",
    href: "https://fluxen-sistema-de-vendas.vercel.app/",
    image: "/fluxen-preview.webp",
    tone: "fluxen",
    label: "GESTÃO INTELIGENTE",
    sublabel: "Vendas · Estoque · Financeiro",
    tags: ["Sistema web", "Dashboard", "Banco de dados"],
  },
  {
    number: "05",
    title: "Back Fire",
    category: "Agência digital & conversão",
    description:
      "Landing page comercial para uma agência de desenvolvimento, com portfólio, apresentação da equipe, serviços, depoimentos, perguntas frequentes e chamadas diretas para orçamento.",
    href: "https://back-fire.vercel.app/",
    image: "/back-fire-preview.webp",
    tone: "fire",
    label: "PRESENÇA QUE VENDE",
    sublabel: "Sites · Estratégia · Conversão",
    tags: ["Landing page", "Agência digital", "WhatsApp"],
  },
];

const services = [
  {
    number: "01",
    title: "Landing pages",
    text: "Páginas rápidas e estratégicas para apresentar uma oferta, captar contatos e transformar visitas em oportunidades.",
  },
  {
    number: "02",
    title: "Sites institucionais",
    text: "Presença digital completa para negócios e profissionais, com conteúdo organizado, credibilidade e experiência responsiva.",
  },
  {
    number: "03",
    title: "Dashboards & BI",
    text: "Painéis que transformam dados em indicadores claros para acompanhar resultados e apoiar decisões melhores.",
  },
  {
    number: "04",
    title: "Dados & sistemas",
    text: "Planejamento de estruturas com SQL, PostgreSQL e Supabase, integrações e sistemas sob medida para processos reais.",
  },
];

type StackItem = {
  name: string;
  area: string;
  icon: string | null;
  kind?: "sql" | "powerbi" | "excel";
};

const stack: StackItem[] = [
  { name: "HTML", area: "Frontend", icon: "https://cdn.simpleicons.org/html5/E34F26" },
  { name: "CSS", area: "Frontend", icon: "https://cdn.simpleicons.org/css/663399" },
  { name: "JavaScript", area: "Frontend", icon: "https://cdn.simpleicons.org/javascript/F7DF1E" },
  { name: "TypeScript", area: "Frontend", icon: "https://cdn.simpleicons.org/typescript/3178C6" },
  { name: "SQL", area: "Dados", icon: null, kind: "sql" },
  { name: "PostgreSQL", area: "Banco de dados", icon: "https://cdn.simpleicons.org/postgresql/4169E1" },
  { name: "Supabase", area: "Backend", icon: "https://cdn.simpleicons.org/supabase/3FCF8E" },
  { name: "Python", area: "Dados & automação", icon: "https://cdn.simpleicons.org/python/3776AB" },
  { name: "Power BI", area: "Business Intelligence", icon: null, kind: "powerbi" },
  { name: "Excel", area: "Análise de dados", icon: null, kind: "excel" },
];

const whatsappUrl =
  "https://wa.me/5588999592580?text=Ol%C3%A1%2C%20Mateus!%20Vim%20pelo%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20solicitar%20um%20or%C3%A7amento.";

const learningNow = [
  "SQL & PostgreSQL",
  "Power BI",
  "Python para dados",
  "Supabase",
  "Automação",
  "ITIL & COBIT",
];

export default function Home() {
  return (
    <main>
      <PortfolioEffects />
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Mateus Alves — início">
          <span className="brand-mark" aria-hidden="true">
            <span className="logo-m">M</span>
            <span className="logo-a">A</span>
            <i />
          </span>
          <span className="brand-copy">
            <strong>Mateus Alves</strong>
            <small>Web & Data</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Navegação principal">
          <a href="#projetos">Projetos</a>
          <a href="#servicos">Serviços</a>
          <a href="#sobre">Sobre</a>
        </nav>

        <a
          className="header-cta shimmer-button"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
        >
          Pedir orçamento <span aria-hidden="true">↗</span>
        </a>
      </header>

      <nav className="mobile-dock" aria-label="Navegação rápida">
        <a href="#projetos"><span>01</span>Projetos</a>
        <a href="#servicos"><span>02</span>Serviços</a>
        <a href="#sobre"><span>03</span>Sobre</a>
        <a href="#contato"><span>04</span>Contato</a>
      </nav>

      <section className="hero" id="inicio">
        <div className="hero-orbit" aria-hidden="true">
          <span />
        </div>
        <div className="hero-meteors" aria-hidden="true">
          {Array.from({ length: 8 }, (_, index) => <span key={index} />)}
        </div>
        <div className="hero-kicker">
          <span className="status-dot" /> Analista de dados em formação ·
          Desenvolvedor web
        </div>
        <h1>
          Digital que <em>funciona.</em>
          <br />Dados que <em>decidem.</em>
        </h1>
        <div className="role-loop" aria-label="Especialidades de Mateus Alves">
          <span className="role-prefix">Eu desenvolvo</span>
          <span className="role-window" aria-hidden="true">
            <span className="role-track">
              <span>sites que convertem</span>
              <span>dashboards claros</span>
              <span>sistemas sob medida</span>
              <span>dados que orientam</span>
              <span>sites que convertem</span>
            </span>
          </span>
        </div>
        <aside className="hero-portrait-card magic-border" aria-label="Apresentação de Mateus Alves">
          <div className="hero-photo">
            <img
              src={publicAsset("/mateus-profissional-v2.webp")}
              alt="Retrato profissional colorido de Mateus Alves"
              width="1024"
              height="1024"
            />
            <span className="photo-code">MA / 26</span>
            <span className="availability">
              <i /> Disponível para projetos
            </span>
          </div>
          <div className="hero-photo-caption">
            <strong>Mateus Alves</strong>
            <span>Web · Dados · Automação</span>
          </div>
        </aside>
        <div className="hero-bottom">
          <p>
            Desenvolvo sites que posicionam marcas e soluções de dados que
            simplificam decisões — com estratégia, clareza e atenção aos
            detalhes.
          </p>
          <a className="circle-link" href="#projetos" aria-label="Ver projetos">
            <span>Ver trabalhos</span>
            <b aria-hidden="true">↓</b>
          </a>
        </div>
        <div className="learning-strip" aria-label="O que estou aprendendo agora">
          <div className="learning-title">
            <small>Em evolução</small>
            <strong>Aprendendo agora</strong>
          </div>
          <div className="learning-items" aria-hidden="true">
            <div className="learning-track">
              {[...learningNow, ...learningNow].map((item, index) => (
                <span key={`${item}-${index}`}>{item}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="hero-meta" aria-label="Resumo profissional">
          <span>Itarema · Ceará · Brasil</span>
          <span>Web Design · Desenvolvimento · Dados</span>
          <span>© 2026</span>
        </div>
      </section>

      <section className="statement" aria-label="Proposta de valor">
        <p>
          Não é apenas sobre estar online. É sobre criar uma presença que
          <strong> inspira confiança</strong>, organiza sua mensagem e faz o
          próximo passo parecer natural.
        </p>
      </section>

      <section className="proof-strip" aria-label="Resumo do portfolio">
        <div className="proof-item">
          <strong>05</strong>
          <span>Projetos publicados</span>
        </div>
        <div className="proof-item">
          <strong>10+</strong>
          <span>Tecnologias e ferramentas</span>
        </div>
        <div className="proof-item">
          <strong>04</strong>
          <span>Frentes de atuação</span>
        </div>
        <div className="proof-item proof-highlight">
          <i />
          <span>Disponível para novos projetos</span>
        </div>
      </section>

      <section className="projects section-shell" id="projetos">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Projetos selecionados</span>
            <h2>Trabalhos que falam por si.</h2>
          </div>
          <p>
            Estratégia, experiência e desenvolvimento reunidos em projetos
            digitais feitos para contextos reais.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.title}>
              <a
                className={`project-visual ${project.tone} magic-border`}
                href={project.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Abrir projeto ${project.title}`}
              >
                <div className="browser-top">
                  <span />
                  <span />
                  <span />
                  <b>{project.title}</b>
                </div>
                <div className="project-shot">
                  <img
                    src={publicAsset(project.image)}
                    alt={`Página inicial do projeto ${project.title}`}
                    width="1265"
                    height="710"
                  />
                  <div className="project-overlay">
                    <small>{project.sublabel}</small>
                    <strong>Ver projeto</strong>
                    <i aria-hidden="true">↗</i>
                  </div>
                </div>
              </a>
              <div className="project-copy">
                <div className="project-index">/{project.number}</div>
                <span className="project-status"><i /> Projeto online</span>
                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a
                  className="text-link"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver projeto online <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="github-banner magic-card">
          <div>
            <span className="eyebrow">Mais projetos</span>
            <h3>18 repositórios e novas ideias em construção.</h3>
          </div>
          <p>
            Sistemas de vendas, help desk, sites para diferentes segmentos e
            estudos práticos de desenvolvimento.
          </p>
          <a
            href="https://github.com/mateusteuzin?tab=repositories"
            target="_blank"
            rel="noreferrer"
          >
            Explorar GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="services section-shell" id="servicos">
        <div className="section-heading light-heading">
          <div>
            <span className="eyebrow">Como posso ajudar</span>
            <h2>Do primeiro rascunho ao produto no ar.</h2>
          </div>
          <p>
            Soluções digitais pensadas para o momento do seu negócio, com
            escopo claro e foco no que realmente gera valor.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card magic-card" key={service.number}>
              <span>{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <b aria-hidden="true">↗</b>
            </article>
          ))}
        </div>
      </section>

      <section className="about section-shell" id="sobre">
        <div className="about-profile">
          <div className="portrait-wrap">
            <img
              src={publicAsset("/mateus-profissional-v2.webp")}
              alt="Mateus Alves"
              width="1024"
              height="1024"
            />
            <span>MA</span>
          </div>
          <div className="about-label">
            <span>Analista de dados em formação</span>
            <span>Desenvolvedor web</span>
          </div>
        </div>

        <div className="about-copy">
          <span className="eyebrow">Sobre mim</span>
          <h2>
            Tecnologia com intenção,
            <br />não só por tendência.
          </h2>
          <p className="lead">
            Sou Mateus Alves. Uno desenvolvimento web e análise de dados para
            criar experiências que sejam bonitas na superfície e inteligentes
            por trás dela.
          </p>
          <p>
            Estudo automação, gestão de TI e boas práticas de dados. Em cada
            projeto, busco entender o contexto, reduzir complexidade e entregar
            algo claro, responsivo e fácil de usar.
          </p>

          <div className="tech-grid" aria-label="Tecnologias e ferramentas">
            {stack.map((item) => (
              <div className="tech-card magic-card" key={item.name}>
                <span className={`tech-icon ${item.kind ? `${item.kind}-icon` : ""}`}>
                  {item.icon ? (
                    <img src={item.icon} alt="" width="24" height="24" />
                  ) : item.kind === "powerbi" ? (
                    <span className="powerbi-logo" aria-hidden="true">
                      <i /><i /><i /><i />
                    </span>
                  ) : item.kind === "excel" ? (
                    <span className="excel-logo" aria-hidden="true">
                      <b>X</b><i />
                    </span>
                  ) : (
                    <b>SQL</b>
                  )}
                </span>
                <span className="tech-card-copy">
                  <strong>{item.name}</strong>
                  <small>{item.area}</small>
                </span>
              </div>
            ))}
          </div>

          <a
            className="text-link dark-link"
            href="https://github.com/mateusteuzin"
            target="_blank"
            rel="noreferrer"
          >
            Conhecer meu GitHub <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className="process section-shell">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Processo</span>
            <h2>Clareza do início ao fim.</h2>
          </div>
          <p>
            Um caminho simples para tirar a ideia do papel, tomar boas decisões
            e publicar com confiança.
          </p>
        </div>
        <div className="process-grid">
          <span className="process-beam" aria-hidden="true" />
          <div>
            <span>01</span>
            <h3>Entender</h3>
            <p>Objetivos, público, referências e o problema real a resolver.</p>
          </div>
          <div>
            <span>02</span>
            <h3>Planejar</h3>
            <p>Estrutura, conteúdo, dados e prioridades organizados com clareza.</p>
          </div>
          <div>
            <span>03</span>
            <h3>Construir</h3>
            <p>Design e desenvolvimento responsivo com revisões objetivas.</p>
          </div>
          <div>
            <span>04</span>
            <h3>Entregar</h3>
            <p>Publicação, validação e orientação para os próximos passos.</p>
          </div>
        </div>
      </section>

      <section className="contact" id="contato">
        <div className="contact-grid" aria-hidden="true" />
        <span className="eyebrow">Tem um projeto em mente?</span>
        <h2>
          Vamos criar algo
          <br />que faça <em>sentido.</em>
        </h2>
        <p>
          Conte um pouco sobre sua ideia, seu negócio ou o desafio que você
          quer resolver. Eu respondo com os melhores próximos passos.
        </p>
        <div className="contact-actions">
          <a
            className="primary-contact whatsapp-contact shimmer-button"
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
          >
            Solicitar orçamento no WhatsApp <span aria-hidden="true">↗</span>
          </a>
          <div className="contact-secondary-links">
            <a className="secondary-contact" href="mailto:ma2664223@gmail.com">
              E-mail
            </a>
            <a
              className="secondary-contact"
              href="https://github.com/mateusteuzin"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              className="secondary-contact"
              href="https://www.linkedin.com/in/mateus-alves-1b4a28312"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#inicio">
          <span className="brand-mark" aria-hidden="true">
            <span className="logo-m">M</span>
            <span className="logo-a">A</span>
            <i />
          </span>
          <span className="brand-copy">
            <strong>Mateus Alves</strong>
            <small>Web & Data</small>
          </span>
        </a>
        <div className="footer-links">
          <a href={whatsappUrl} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href="mailto:ma2664223@gmail.com">E-mail</a>
          <a
            href="https://github.com/mateusteuzin"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/mateus-alves-1b4a28312"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
        <p>© 2026 Mateus Alves. Construído com intenção.</p>
      </footer>
    </main>
  );
}
