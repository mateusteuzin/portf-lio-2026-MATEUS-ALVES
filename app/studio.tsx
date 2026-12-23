"use client";
/* eslint-disable @next/next/no-img-element */
import { useState, useEffect, useRef, type ReactNode } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Check,
  Github,
  Linkedin,
  Mail,
  Share2,
  X,
  ArrowLeft,
  Copy,
  ExternalLink,
  Expand,
  ZoomIn,
  ZoomOut,
  CalendarDays,
  LayoutGrid,
  MessageCircle,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { services, projects, social, whatsapp, type Project } from "./catalog";

type Service = (typeof services)[number];
const asset = (base: string, id: string, large = false) =>
  base + "previas/" + id + (large ? "-4k" : "") + ".webp";
const external = { target: "_blank", rel: "noopener noreferrer" };
function Mark() {
  return (
    <svg
      className="mark"
      aria-label="MA"
      viewBox="0 0 68 36"
      fill="currentColor"
    >
      <path d="M0 35V1h9l11 15L31 1h9v34h-9V15L20 30 9 15v20Z" />
      <path d="m42 35 10-24h7L68 35h-8l-4.8-14L50 35Z" fill="var(--blue)" />
      <circle cx="55.5" cy="5" r="4.4" fill="var(--blue)" />
    </svg>
  );
}
function Zap() {
  return (
    <svg
      width="21"
      height="21"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M12 1a11 11 0 0 0-9.56 16.44L1 23l5.72-1.48A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-4.44 16.83l-.35-.2-3.4.88.84-3.37-.2-.34A9 9 0 0 1 12 3Z"
      />
      <path d="M8.4 6.6c.4 0 .62.17.79.56l1 2.4c.21.54-.36 1.1-.88 1.66-.16.2-.12.37-.02.56a8.24 8.24 0 0 0 3.76 3.21c.27.11.41.07.58-.12l1.04-1.25c.17-.2.41-.22.66-.12l2.34 1.12c.35.17.41.31.39.62-.09 1.58-1.39 2.53-2.92 2.53-2.35 0-6-2.16-7.94-4.97-1.92-2.79-1.49-4.48-.45-5.64.39-.42.71-.56 1.13-.56Z" />
    </svg>
  );
}

function Social() {
  return (
    <div className="social">
      <a href={social.github} {...external} aria-label="GitHub">
        <Github />
      </a>
      <a href={social.linkedin} {...external} aria-label="LinkedIn">
        <Linkedin />
      </a>
      <a href={social.email} aria-label="E-mail">
        <Mail />
      </a>
      <a href={whatsapp()} {...external} aria-label="WhatsApp">
        <Zap />
      </a>
    </div>
  );
}
function Share() {
  const [notice, setNotice] = useState("");
  async function share() {
    const url = location.href.split("#")[0];
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setNotice("Link copiado");
      setTimeout(() => setNotice(""), 2400);
    } catch (err) {
      if ((err as Error).name !== "AbortError")
        window.prompt("Copie o link", url);
    }
  }
  return (
    <button className="share" onClick={share} aria-label="Compartilhar página">
      {notice ? <Check /> : <Share2 />}
      <span role="status">{notice}</span>
    </button>
  );
}
function Links({ full = false }: { full?: boolean }) {
  return (
    <div className="links">
      {services.map(({ id, name, icon: Icon, desc }) => (
        <a href={"#" + id} key={id} className={"service " + id}>
          <span className="ico">
            <Icon />
          </span>
          <span className="service-text">
            <strong>{name}</strong>
            <small>{desc}</small>
          </span>
          <ChevronRight className="chev" />
        </a>
      ))}
      {!full && (
        <a className="button direct" {...external} href={whatsapp()}>
          <Zap />
          Falar no WhatsApp
        </a>
      )}
    </div>
  );
}
function Waves() {
  return (
    <div className="waves" aria-hidden="true">
      <svg
        viewBox="0 0 1440 750"
        preserveAspectRatio="none"
        fill="none"
        stroke="currentColor"
      >
        {Array.from({ length: 18 }, (_, i) => (
          <path
            key={i}
            d={`M-40 ${170 + i * 8} C250 ${-120 + i * 22},375 ${700 - i * 6},720 420 S1210 ${60 + i * 24},1480 ${200 + i * 13}`}
          />
        ))}
      </svg>
    </div>
  );
}
function Bio() {
  return (
    <main className="bio">
      <Waves />
      <div className="column">
        <header className="top">
          <Mark />
          <Share />
        </header>
        <section className="identity">
          <div className="portrait">
            <img
              src="./mateus-profissional-v2.webp"
              alt="Mateus Alves"
              width="116"
              height="116"
              fetchPriority="high"
            />
          </div>
          <h1>Mateus Alves</h1>
          <p>
            Desenvolvedor web <b>·</b> Dados e automação
          </p>
          <Social />
        </section>
        <a className="feature" href="./portfolio/">
          <div>
            <span className="feature-label">
              <LayoutGrid /> {projects.length} projetos
            </span>
            <h2>Meu portfólio</h2>
            <span className="visit">
              Ver projetos <ChevronRight />
            </span>
          </div>
          <div className="fan" aria-hidden="true">
            {["wind", "acai", "passodetalhe"].map((id) => (
              <img key={id} src={asset("./", id)} alt="" />
            ))}
          </div>
        </a>
        <h2 id="servicos-bio" className="question">
          O que você precisa?
        </h2>
        <Links />
        <footer>
          Mateus Alves <span>·</span> Itarema, CE
        </footer>
      </div>
    </main>
  );
}

type ViewShot = (p: Project, id?: string) => void;
function Card({
  item,
  base,
  show,
  area,
}: {
  item: Project;
  base: string;
  show: ViewShot;
  area: string;
}) {
  const phone = item.id === "acai";
  const ref = area && item.areas.includes(area) ? "_" + area : "";
  return (
    <article className="work" id={area ? undefined : item.anchor}>
      <button
        className={phone ? "shot phone-pair" : item.mobile ? "shot devices devices-" + item.id : "shot"}
        onClick={() => show(item, item.mobile && window.matchMedia("(max-width: 640px)").matches
          ? item.id + "-celular" : item.id)}
        aria-label={phone ? "Ver Açaí do Villa no celular" : "Ampliar " + item.name + " em 4K" + (item.mobile ? " e no celular" : "")}
      >
        {phone ? (
          <>
            <img src={asset(base, "villa-capa")} alt="" loading="lazy" />
            <img src={asset(base, "villa-lista")} alt="Açaí no copo em três tamanhos" loading="lazy" />
          </>
        ) : (
          <img
            src={asset(base, item.desktopPreview ?? item.id)}
            width="840"
            height="473"
            loading="lazy"
            alt={"Prévia de " + item.name}
          />
        )}
        {item.mobile && (
          <img className="device-phone" src={asset(base, item.id + "-mini")}
            width="234" height="486" alt={"Versão de celular de " + item.name} loading="lazy" />
        )}
        <span>
          <Expand />
          {phone ? "Celular" : item.mobile ? "4K + Celular" : "4K"}
        </span>
      </button>
      <div className="info">
        <small>{item.tag}</small>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        {item.demos && (
          <div className="work-demos">
            {item.demos.map(({ fragment, label, icon: Icon }) => (
              <a
                key={fragment}
                className="detail"
                href={item.url + "#" + fragment}
                aria-label={label + " no " + item.name}
                {...external}
              >
                <Icon aria-hidden="true" /> {label}
              </a>
            ))}
          </div>
        )}
        {item.detail && (
          <button className="detail" onClick={() => show(item, item.detail)}>
            Ver tela do produto <Expand />
          </button>
        )}
        <div className="actions">
          <a href={item.url.startsWith("https://") ? item.url : base + item.url} {...external}>
            {item.action ?? "Abrir site"} <ExternalLink />
          </a>
          <a className="similar" href={"#pedido-" + item.id + ref}>
            Quero um assim
          </a>
        </div>
      </div>
    </article>
  );
}
function Portfolio({ base, show }: { base: string; show: ViewShot }) {
  const [filter, setFilter] = useState("");
  const results = filter
    ? projects.filter((p) => p.areas.includes(filter))
    : projects;
  return (
    <main className="folio">
      <header className="wrap nav">
        <a href={base} className="brand">
          <Mark />
          <b>Mateus Alves</b>
        </a>
        <nav>
          <a href={base}>Links</a>
          <a href="#projetos">Projetos</a>
          <a href="#servicos">Serviços</a>
          <a href="#sobre">Sobre</a>
        </nav>
        <a className="button" href="#ideia">
          Pedir orçamento
        </a>
      </header>
      <section className="intro wrap" id="inicio">
        <a href={base} className="back">
          <ArrowLeft /> Voltar aos links
        </a>
        <h1>
          Projetos <em>em ação.</em>
        </h1>
        <p>
          Explore os sites, teste as experiências e escolha uma referência para
          o seu negócio.
        </p>
      </section>
      <section className="wrap gallery" id="projetos" aria-label="Projetos">
        <div className="filters" role="group" aria-label="Filtrar projetos">
          {[{ id: "", title: "Todos" }, ...services.slice(0, -1)].map(
            ({ id, title }) => (
              <button
                key={id}
                onClick={() => setFilter(id)}
                aria-pressed={filter === id}
              >
                {title}
                {!id ? " (" + projects.length + ")" : ""}
              </button>
            ),
          )}
        </div>
        <p className="sr" role="status">
          {results.length} projetos encontrados
        </p>
        {(!filter || filter === "agendamentos") && (
          <a className="try" href="#simular">
            <span className="ico">
              <CalendarDays />
            </span>
            <div>
              <strong>Teste um agendamento</strong>
              <p>Escolha um serviço, o dia e o horário na demonstração.</p>
            </div>
            <span className="try-text">Experimentar</span>
            <ChevronRight />
          </a>
        )}
        <div className="grid">
          {results.map((item) => (
            <Card key={item.id} {...{ item, base, show }} area={filter} />
          ))}
        </div>
      </section>
      <section id="servicos" className="wrap block">
        <span className="eyebrow">Serviços</span>
        <h2>O que você precisa?</h2>
        <Links full />
      </section>
      <section className="wrap block" id="sobre">
        <div className="about">
          <img
            src={base + "mateus-profissional-v2.webp"}
            width="360"
            height="360"
            loading="lazy"
            alt="Retrato de Mateus Alves"
          />
          <div>
            <span className="eyebrow">Sobre mim</span>
            <h2>Sou Mateus Alves.</h2>
            <p>
              Sou desenvolvedor web e analista de dados em formação, de Itarema,
              no Ceará. Crio sites de agendamento, lojas e cardápios online para
              lanchonetes, hamburguerias e açaiterias. Também desenvolvo sistemas
              para receber pedidos e controlar estoque, vendas e caixa.
            </p>
            <p>
              Uso TypeScript, React, SQL, PostgreSQL, Supabase, Python e Power
              BI. Escolho as ferramentas de acordo com as necessidades de cada
              projeto.
            </p>
            <Social />
          </div>
        </div>
      </section>
      <section className="wrap block" id="processo">
        <span className="eyebrow">Como trabalho</span>
        <h2>Da conversa à entrega.</h2>
        <div className="steps">
          {[
            [
              "01",
              "Entender",
              "Conversamos sobre seu público, seus objetivos, o prazo e o orçamento.",
            ],
            [
              "02",
              "Criar",
              "Você acompanha as telas e testa os fluxos que seus clientes vão usar.",
            ],
            [
              "03",
              "Publicar",
              "Reviso o site no celular e no computador, publico e mostro como usar.",
            ],
          ].map(([num, h, t]) => (
            <div key={num}>
              <b>{num}</b>
              <h3>{h}</h3>
              <p>{t}</p>
            </div>
          ))}
        </div>
      </section>
      <footer className="contact" id="contato">
        <div className="wrap">
          <h2>Vamos conversar?</h2>
          <a href={whatsapp()} {...external} className="button">
            <Zap />
            Falar no WhatsApp
          </a>
          <a href={social.email}>ma2664223@gmail.com</a>
        </div>
      </footer>
    </main>
  );
}

function Overlay({
  label,
  close,
  children,
  kind = "",
}: {
  label: string;
  close: () => void;
  children: ReactNode;
  kind?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={"modal " + kind}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="inside">
        <button className="close" aria-label="Fechar" onClick={close}>
          <X />
        </button>
        {children}
      </div>
    </dialog>
  );
}
const villaScreens = [
  { id: "villa-copos", label: "Copos", alt: "Copos de açaí de 300, 400 e 500 ml" },
  { id: "villa-mais", label: "Mais opções", alt: "Marmitas, vitaminas de açaí e gelatos" },
  { id: "villa-montar", label: "Montagem", alt: "Escolha da base e dos complementos do açaí" },
];

function Gallery({
  project,
  id,
  base,
  close,
  show,
}: {
  project: Project;
  id: string;
  base: string;
  close: () => void;
  show: ViewShot;
}) {
  const [zoom, setZoom] = useState(false);
  const [screen, setScreen] = useState(villaScreens[0]);
  const menuPreview = project.id === "acai";
  const mobileId = project.id + "-celular";
  const mobile = project.mobile && id === mobileId;
  const phone = menuPreview || mobile;
  const desktopId = id === project.id || mobile ? (project.desktopPreview ?? project.id) : id;
  const desktop = asset(base, desktopId, true);
  const url = phone ? asset(base, menuPreview ? screen.id : mobileId) : desktop;
  const alt = menuPreview ? screen.alt : "Tela de " + project.name + (mobile ? " no celular" : "");
  return (
    <Overlay label={"Prévia de " + project.name} close={close} kind={phone ? "viewer phone-viewer" : "viewer"}>
      <div className="viewer-title">
        <h2>{project.name}</h2>
        <small>{menuPreview ? "Cardápio no celular" : mobile ? "Versão de celular" : "4K · 3840 × 2160"}</small>
      </div>
      {project.mobile && (
        <div className="phone-options device-options" role="group" aria-label="Formato da prévia">
          {[[project.id, "Computador 4K"], [mobileId, "Celular"]].map(([value, label]) => (
            <button key={value} aria-pressed={id === value} onClick={() => {
              setZoom(false);
              show(project, value);
            }}>
              {label}
            </button>
          ))}
        </div>
      )}
      {menuPreview && (
        <div className="phone-options" role="group" aria-label="Telas do cardápio">
          {villaScreens.map((option) => (
            <button
              key={option.id}
              aria-pressed={screen.id === option.id}
              onClick={() => {
                setScreen(option);
                setZoom(false);
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
      <div className={"zoom " + (zoom ? "expanded" : "")} key={url}>
        <button
          aria-label={(zoom ? "Reduzir captura" : "Ampliar captura") + (phone ? " de " + alt : "")}
          onClick={() => setZoom(!zoom)}
        >
          <img alt={alt} src={url} />
        </button>
      </div>
      <div className="viewer-tools">
        <button onClick={() => setZoom(!zoom)}>
          {zoom ? <ZoomOut /> : <ZoomIn />}
          {zoom ? "Ajustar" : "Ampliar"}
        </button>
        {project.detail && (
          <button
            onClick={() => {
              show(project, id === project.id ? project.detail : project.id);
              setZoom(false);
            }}
          >
            <Layers />
            {id === project.id ? "Produto" : "Catálogo"}
          </button>
        )}
        <a href={mobile ? url : desktop} {...external}>
          {menuPreview ? "Computador 4K" : mobile ? "Abrir foto" : "Abrir 4K"} <ExternalLink />
        </a>
      </div>
    </Overlay>
  );
}

const menu = ["Corte de cabelo", "Barba", "Corte e barba"];
function Schedule() {
  const [selection, setSelection] = useState([0, -1, -1]);
  const [confirmed, setConfirmed] = useState(false);
  const [days] = useState(() =>
    Array.from({ length: 4 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() + i + 1);
      return d
        .toLocaleDateString("pt-BR", {
          weekday: "short",
          day: "2-digit",
          month: "2-digit",
        })
        .replace(".,", "")
        .replace(".", "");
    }),
  );
  const groups = [menu, days, ["09:00", "10:30", "14:00", "16:30"]];
  return (
    <>
      <span className="eyebrow">Demonstração · Barbearia</span>
      <h2>Agende um horário</h2>
      <p>Teste a experiência do cliente. Os horários são fictícios.</p>
      {confirmed ? (
        <div className="success">
          <CheckCircle2 />
          <h3>Simulação concluída</h3>
          <p>{groups.map((g, i) => g[selection[i]]).join(" · ")}</p>
          <p>Nenhum horário foi reservado.</p>
          <button className="detail" onClick={() => setConfirmed(false)}>
            Alterar escolhas
          </button>
        </div>
      ) : (
        <>
          {groups.map((list, i) => (
            <fieldset key={i}>
              <legend>{["1. Serviço", "2. Dia", "3. Horário"][i]}</legend>
              <div className="choices">
                {list.map((t, j) => (
                  <button
                    key={j}
                    aria-pressed={selection[i] === j}
                    onClick={() =>
                      setSelection(
                        selection.map((v, k) =>
                          k === i ? j : i === 1 && k === 2 ? -1 : v,
                        ),
                      )
                    }
                  >
                    {t}
                  </button>
                ))}
              </div>
            </fieldset>
          ))}
          <button
            className="button wide"
            disabled={selection.includes(-1)}
            onClick={() => setConfirmed(true)}
          >
            Simular agendamento
          </button>
        </>
      )}
      <a
        className={"wide button " + (confirmed ? "" : "muted")}
        href="#pedido-corta_agendamentos"
      >
        Quero uma agenda assim
      </a>
    </>
  );
}
function Quote({ service, project }: { service: Service; project?: Project }) {
  const [business, setBusiness] = useState(""),
    [extra, setExtra] = useState(""),
    [chosen, setChosen] = useState<string[]>([]),
    [copied, setCopied] = useState(false);
  const features = project?.quote?.features ?? (
    project?.id === "acai"
      ? [
          "Cardápio online",
          "Entrega e retirada",
          "Controle de estoque",
          "Controle de vendas",
          "Controle de caixa",
        ]
      : service.features);
  const info = project?.quote?.site ?? (
    project?.id === "acai"
      ? "um sistema de pedidos online"
      : project?.id === "passo"
        ? "uma loja online"
        : (
            {
              agendamentos: "um site de agendamentos",
              "landing-page": "uma landing page",
              lojas: "uma loja ou um cardápio para receber pedidos online",
              institucional: "um site institucional",
              sistemas: "um sistema ou dashboard",
              ideia: "um projeto personalizado",
            } as Record<string, string>
          )[service.id]);
  const message = [
    "Oi, Mateus! Vim pelo seu portfólio e gostaria de um orçamento para " +
      info +
      ".",
    project
      ? "Gostei do projeto " + project.name + " e quero algo parecido."
      : "",
    business.trim() ? "Meu negócio é " + business.trim() + "." : "",
    chosen.length
      ? "Preciso de " +
        chosen.map((x) => x.charAt(0).toLowerCase() + x.slice(1)).join(", ") +
        "."
      : "",
    extra.trim(),
    "Pode me informar os valores e prazos?",
  ]
    .filter(Boolean)
    .join("\n");
  return (
    <>
      {service.id === "ideia" ? (
        <span className="eyebrow">Seu projeto</span>
      ) : (
        <a className="back" href={"#" + service.id}>
          <ChevronLeft /> {service.name}
        </a>
      )}
      <h2>Pedir orçamento</h2>
      {project && (
        <p className="ref">
          Referência escolhida <strong>{project.name}</strong>
        </p>
      )}
      <label className="field">
        Seu negócio <small>(opcional)</small>
        <input
          placeholder={
            project?.quote?.example ?? (service.id === "lojas" || project?.id === "acai"
              ? "Ex. Hamburgueria em Itarema"
              : "Ex. Barbearia em Fortaleza")
          }
          value={business}
          maxLength={72}
          onChange={(e) => setBusiness(e.target.value)}
        />
      </label>
      {features.length > 0 && (
        <fieldset>
          <legend>O que gostaria de incluir?</legend>
          <div className="choices">
            {features.map((t) => (
              <button
                key={t}
                aria-pressed={chosen.includes(t)}
                onClick={() =>
                  setChosen(
                    chosen.includes(t)
                      ? chosen.filter((x) => x !== t)
                      : [...chosen, t],
                  )
                }
              >
                {chosen.includes(t) && <Check />}
                {t}
              </button>
            ))}
          </div>
        </fieldset>
      )}
      <label className="field">
        Mais detalhes <small>(opcional)</small>
        <textarea
          placeholder="Conte um pouco sobre sua ideia"
          rows={2}
          maxLength={420}
          value={extra}
          onChange={(e) => setExtra(e.target.value)}
        />
      </label>
      <div className="message">
        <strong>Sua mensagem</strong>
        <p>{message}</p>
        <button
          className="detail"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(message);
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            } catch {
              window.prompt("Copie a mensagem", message);
            }
          }}
        >
          {copied ? <Check /> : <Copy />}
          {copied ? "Copiada" : "Copiar mensagem"}
        </button>
      </div>
      <div className="send">
        <a className="button wide green" href={whatsapp(message)} {...external}>
          <Zap />
          Abrir WhatsApp
        </a>
        <p className="note">Você revisa e envia a mensagem no WhatsApp.</p>
      </div>
    </>
  );
}
function Category({
  service,
  show,
  base,
}: {
  service: Service;
  show: ViewShot;
  base: string;
}) {
  const Icon = service.icon;
  return (
    <>
      <span className={"badge " + service.id}>
        <span className="ico">
          <Icon />
        </span>
      </span>
      <h2>{service.name}</h2>
      <p>{service.example}</p>
      <div className="main-ctas">
        {service.id === "agendamentos" && (
          <a className="button" href="#simular">
            <CalendarDays />
            Testar agenda
          </a>
        )}
        <a
          className={"button " + (service.id === "agendamentos" ? "muted" : "")}
          href={"#orcamento-" + service.id}
        >
          <MessageCircle />
          Pedir orçamento
        </a>
      </div>
      <h3 className="related">Veja na prática</h3>
      <div className="examples">
        {projects
          .filter((p) => p.areas.includes(service.id))
          .map((item) => (
            <Card key={item.id} {...{ item, base, show }} area={service.id} />
          ))}
      </div>
    </>
  );
}

export default function Studio({ portfolio }: { portfolio: boolean }) {
  const [hash, setHash] = useState("");
  const [shot, setShot] = useState<{ project: Project; id: string } | null>(
    null,
  );
  const base = portfolio ? "../" : "./";
  const show: ViewShot = (project, id) =>
    setShot({ project, id: id || project.id });
  useEffect(() => {
    const sync = () => {
      const h = window.location.hash.slice(1);
      if (
        !portfolio &&
        ["sobre", "projetos", "servicos", "processo", "contato"].includes(h)
      ) {
        location.replace("./portfolio/#" + h);
        return;
      }
      setHash(h);
      setShot(null);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
    };
  }, [portfolio]);
  const close = () => {
    history.replaceState(
      history.state,
      "",
      location.pathname + location.search,
    );
    setHash("");
  };
  const [key, area] = hash.slice(7).split("_");
  const project = hash.startsWith("pedido-")
    ? projects.find((i) => i.id === key)
    : undefined;
  const quote = !!project || hash.startsWith("orcamento-") || hash === "ideia";
  const type = project
    ? project.areas.includes(area)
      ? area
      : project.areas[0]
    : hash.replace(/^orcamento-/, "");
  const service = services.find((i) => i.id === type);
  return (
    <>
      {portfolio ? <Portfolio {...{ show, base }} /> : <Bio />}
      {hash === "simular" ? (
        <Overlay key={hash} label="Teste de agendamento" close={close}>
          <Schedule />
        </Overlay>
      ) : (
        service && (
          <Overlay
            key={hash}
            label={quote ? "Pedir orçamento" : service.name}
            close={close}
          >
            {quote ? (
              <Quote service={service} project={project} />
            ) : (
              <Category {...{ service, base, show }} />
            )}
          </Overlay>
        )
      )}
      {shot && (
        <Gallery {...shot} {...{ base, show }} close={() => setShot(null)} />
      )}
    </>
  );
}
