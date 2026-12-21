import Studio from "../studio";
export const dynamic = "force-static";
export const metadata = {
  title: "Portfólio de Mateus Alves | Sites, agendamentos e lojas",
  description:
    "Veja sites de agendamento, lojas e cardápios online para lanchonetes e hamburguerias, com pedidos, controle de estoque, vendas e caixa.",
};
export default function Portfolio() {
  return <Studio portfolio />;
}
