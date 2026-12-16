import {
  CalendarDays,
  PanelsTopLeft,
  ShoppingBag,
  Building2,
  Database,
  Lightbulb,
} from "lucide-react";

export const services = [
  {
    id: "agendamentos",
    name: "Site de agendamentos",
    title: "Agendamentos",
    icon: CalendarDays,
    desc: "Serviços, horários e reservas online",
    example: "Uma agenda para seus clientes escolherem serviço, dia e horário.",
    features: ["Agenda por profissional", "Lembretes", "Pagamento de sinal"],
  },
  {
    id: "landing-page",
    name: "Landing page",
    title: "Landing pages",
    icon: PanelsTopLeft,
    desc: "Uma página para divulgar e vender",
    example: "Apresente sua oferta e receba contatos de quem se interessou.",
    features: ["Formulário", "Depoimentos", "Integração com WhatsApp"],
  },
  {
    id: "lojas",
    name: "Loja ou cardápio digital",
    title: "Lojas e cardápios",
    icon: ShoppingBag,
    desc: "Catálogo, sacola e pedidos pelo WhatsApp",
    example:
      "Deixe o cliente escolher produtos, personalizar o pedido e revisar a sacola.",
    features: ["Catálogo com filtros", "Carrinho", "Pedidos no WhatsApp"],
  },
  {
    id: "institucional",
    name: "Site institucional",
    title: "Institucionais",
    icon: Building2,
    desc: "Sua empresa, serviços e portfólio",
    example:
      "Mostre seu trabalho, apresente a equipe e organize seus canais de contato.",
    features: ["Galeria de projetos", "Várias páginas", "Mapa e contato"],
  },
  {
    id: "sistemas",
    name: "Sistemas e dashboards",
    title: "Sistemas",
    icon: Database,
    desc: "Painéis, dados e automações",
    example: "Organize sua operação com um sistema para sua equipe.",
    features: [
      "Painel de indicadores",
      "Controle de acesso",
      "Integração de dados",
    ],
  },
  {
    id: "ideia",
    name: "Outro projeto",
    title: "Outro projeto",
    icon: Lightbulb,
    desc: "Conte o que você tem em mente",
    example: "Conte um pouco sobre sua ideia e o que você precisa resolver.",
    features: [],
  },
];
export type Project = {
  id: string;
  name: string;
  tag: string;
  url: string;
  description: string;
  areas: string[];
  detail?: string;
  demo?: boolean;
};
export const projects: Project[] = [
  {
    id: "passo",
    name: "Passo Firme",
    tag: "Loja de tênis · Demonstração",
    url: "https://passo-firme-ten.vercel.app/",
    areas: ["lojas"],
    detail: "passodetalhe",
    description:
      "Filtre os tênis, escolha cor e tamanho e monte a sacola para pedir pelo WhatsApp.",
  },
  {
    id: "melanina",
    name: "La Melanina",
    tag: "Estúdio de bronzeamento",
    url: "https://la-melanina.vercel.app/",
    areas: ["agendamentos", "institucional"],
    description:
      "Compare os serviços de bronzeamento, confira os valores e veja como escolher um horário.",
  },
  {
    id: "acai",
    name: "Açaí do Villa",
    tag: "Cardápio · Demonstração",
    url: "acai/",
    areas: ["lojas"],
    demo: true,
    description:
      "Monte um açaí, escolha os complementos e confira o total em uma simulação de pedido.",
  },
  {
    id: "corta",
    name: "CortaFlow",
    tag: "Sistema para barbearias",
    url: "https://cortaflow.vercel.app/",
    areas: ["agendamentos", "sistemas"],
    description:
      "Conheça o painel que reúne a agenda dos barbeiros, a gestão de clientes e os indicadores da barbearia.",
  },
  {
    id: "wind",
    name: "Wind Life Home",
    tag: "Hospedagem e kitesurf",
    url: "https://www.windlifeilha.com/",
    areas: ["agendamentos", "landing-page"],
    description:
      "Explore as acomodações na Ilha do Guajiru, consulte datas e simule o valor da estadia.",
  },
  {
    id: "kauanne",
    name: "Kauanne Pontes",
    tag: "Portfólio de engenharia",
    url: "https://kauanne-pontes-elevated-engineering.vercel.app/",
    areas: ["institucional"],
    description:
      "Explore projetos residenciais, plantas e galerias de uma engenheira civil.",
  },
  {
    id: "vyron",
    name: "VYRON",
    tag: "Estúdio digital",
    url: "https://vyron-digital-studio.cortaflow178.chatgpt.site/",
    areas: ["landing-page", "institucional"],
    description:
      "Navegue por projetos de diferentes segmentos e experimente o simulador de orçamento do estúdio.",
  },
  {
    id: "fire",
    name: "Back Fire",
    tag: "Agência digital",
    url: "https://back-fire.vercel.app/",
    areas: ["landing-page"],
    description:
      "Conheça os serviços, tire dúvidas e veja como uma página leva o visitante até o pedido de orçamento.",
  },
  {
    id: "tauge",
    name: "Tauge Tecnologia",
    tag: "Infraestrutura de TI",
    url: "https://site-tauge-projeto.vercel.app/",
    areas: ["institucional"],
    description:
      "Conheça as soluções de infraestrutura, segurança e continuidade e encontre o canal de atendimento.",
  },
];
export const social = {
  github: "https://github.com/mateusteuzin",
  linkedin: "https://www.linkedin.com/in/mateus-alves-1b4a28312",
  email: "mailto:ma2664223@gmail.com",
};
export const whatsapp = (
  msg = "Oi, Mateus! Vi seu portfólio e gostaria de conversar sobre um projeto. Pode me ajudar?",
) => "https://wa.me/5588999592580?text=" + encodeURIComponent(msg);
