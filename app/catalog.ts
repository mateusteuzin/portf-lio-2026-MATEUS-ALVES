import {
  type LucideIcon,
  CalendarDays,
  CirclePlay,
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
    name: "Lojas e cardápios online",
    title: "Lojas e cardápios",
    icon: ShoppingBag,
    desc: "Pedidos online para lanchonetes, hamburguerias e açaiterias",
    example:
      "Receba pedidos pelo seu próprio site. O cliente escolhe os produtos, personaliza os itens e decide entre entrega e retirada. Sua equipe acompanha as vendas, o estoque e o caixa.",
    features: [
      "Catálogo com filtros",
      "Carrinho",
      "Pedidos online",
      "Pedidos no WhatsApp",
      "Entrega e retirada",
      "Controle de estoque",
      "Controle de vendas",
      "Controle de caixa",
    ],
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
    desc: "Gestão de estoque, vendas e caixa",
    example: "Acompanhe os pedidos, confira as vendas e controle o estoque e o caixa em um painel para sua equipe.",
    features: [
      "Controle de estoque",
      "Controle de vendas",
      "Controle de caixa",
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
  anchor?: string;
  name: string;
  tag: string;
  url: string;
  description: string;
  areas: string[];
  detail?: string;
  mobile?: boolean;
  desktopPreview?: string;
  demos?: { label: string; fragment: string; icon: LucideIcon }[];
  quote?: { site: string; example: string; features: string[] };
  action?: string;
};
export const projects: Project[] = [
  {
    id: "dobra",
    name: "Dobra 65",
    tag: "Configurador de produto em 3D",
    url: "dobra/",
    mobile: true,
    action: "Montar teclado",
    areas: ["lojas", "sistemas"],
    description:
      "Gire o teclado, combine as cores e teste as teclas com som. Salve uma imagem ou compartilhe o link da sua montagem.",
    quote: {
      site: "um configurador de produtos em 3D",
      example: "Ex. Loja de acessórios personalizados",
      features: ["Modelo 3D interativo", "Opções de acabamento", "Link compartilhável", "Exportação em PNG"],
    },
  },
  {
    id: "lambe",
    name: "Lambe",
    tag: "Estúdio de cartazes",
    url: "lambe/",
    mobile: true,
    action: "Criar cartaz",
    areas: ["sistemas", "ideia"],
    description:
      "Escolha uma gravura, edite o texto e combine as tintas. Baixe sua arte em PNG para imprimir ou postar nas redes.",
    quote: {
      site: "um editor de artes para eventos",
      example: "Ex. Produtora cultural no Ceará",
      features: ["Editor de texto", "Paletas e gravuras", "Histórico de edições", "Exportação em PNG"],
    },
  },
  {
    id: "veloce",
    name: "Veloce",
    tag: "Concessionária de luxo · Demonstração",
    url: "https://veloce-motors-pi.vercel.app/",
    mobile: true,
    action: "Visitar site",
    areas: ["institucional", "agendamentos"],
    description:
      "Veja o interior de cada carro, compare as fichas técnicas lado a lado e simule uma visita ao showroom.",
    quote: {
      site: "um site para concessionária",
      example: "Ex. Loja de veículos em Fortaleza",
      features: ["Galeria de veículos", "Comparação de modelos", "Favoritos", "Agendamento de visitas"],
    },
  },
  {
    id: "noctrl",
    name: "NOCTRL",
    tag: "Streetwear · Demonstração",
    url: "https://noctrl-streetwear.vercel.app/",
    mobile: true,
    action: "Testar loja",
    areas: ["lojas"],
    description:
      "Escolha as peças direto nas fotos da coleção, veja como vestem e simule a compra com frete e desconto no Pix.",
    quote: {
      site: "uma loja virtual de roupas",
      example: "Ex. Marca de streetwear em Fortaleza",
      features: ["Compra pelo look", "Filtros por tamanho", "Favoritos e sacola", "Cálculo de frete"],
    },
  },
  {
    id: "caio-reis",
    name: "Caio Reis",
    tag: "Personal trainer · Demonstração",
    url: "caio-reis/",
    mobile: true,
    action: "Testar site",
    areas: ["landing-page", "institucional"],
    description:
      "Veja o vídeo de treino, compare os planos e simule a avaliação inicial de um aluno pelo celular.",
    quote: {
      site: "um site para personal trainer",
      example: "Ex. Personal trainer em Fortaleza",
      features: ["Vídeo de treino", "Planos e preços", "Avaliação inicial", "Antes e depois", "Contato pelo WhatsApp"],
    },
  },
  {
    id: "brumelia",
    name: "Brumélia",
    tag: "Pousada · Demonstração",
    url: "brumelia/",
    mobile: true,
    action: "Testar site",
    areas: ["institucional", "agendamentos", "landing-page"],
    description:
      "Explore as cabanas na Serra da Mantiqueira, escolha as datas e simule o valor da estadia.",
    quote: {
      site: "um site para pousada",
      example: "Ex. Pousada em Itarema",
      features: ["Galeria das acomodações", "Calendário de reservas", "Cálculo de diárias", "Contato pelo WhatsApp"],
    },
  },
  {
    id: "acai",
    name: "Açaí do Villa",
    tag: "Pedidos online e gestão",
    url: "https://acaidovilla.online/",
    areas: ["lojas", "sistemas"],
    action: "Ver cardápio",
    description:
      "O cliente monta o pedido online e escolhe entrega ou retirada. No painel, a equipe controla o estoque, as vendas e o caixa.",
  },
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
    desktopPreview: "melanina-mayara",
    mobile: true,
    name: "La Melanina",
    tag: "Estúdio de bronzeamento",
    url: "https://la-melanina.vercel.app/",
    areas: ["agendamentos", "institucional"],
    description:
      "Compare os serviços de bronzeamento, confira os valores e veja como escolher um horário.",
  },
  {
    id: "corta",
    anchor: "cortaflow",
    name: "CortaFlow",
    tag: "Agenda e gestão para barbearias",
    url: "https://cortaflow.com.br/",
    desktopPreview: "corta-fluxo",
    mobile: true,
    areas: ["agendamentos", "sistemas"],
    description:
      "O cliente escolhe serviço, barbeiro e horário pelo link. A barbearia acompanha a agenda, o caixa e as comissões pelo celular.",
    demos: [
      { label: "Ver vídeos", fragment: "demonstracao", icon: CirclePlay },
      { label: "Simular reserva", fragment: "produto", icon: CalendarDays },
    ],
    quote: {
      site: "um sistema de agendamento e gestão para barbearia",
      example: "Ex. Barbearia com três profissionais",
      features: [
        "Agendamento por link",
        "Agenda por profissional",
        "Comissões da equipe",
        "Controle de caixa",
        "Relatórios de atendimento",
      ],
    },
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
    desktopPreview: "kauanne-duplex",
    mobile: true,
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
