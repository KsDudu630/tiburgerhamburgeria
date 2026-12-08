import { Award, Bike, HeartHandshake, Leaf } from "lucide-react";

const items = [
  { icon: Leaf, title: "Ingredientes frescos", text: "Selecionados todos os dias para garantir sabor e qualidade." },
  { icon: Award, title: "Carne de qualidade", text: "Cortes escolhidos e preparo cuidadoso em cada burger." },
  { icon: Bike, title: "Delivery com carinho", text: "Seu pedido preparado com cuidado até chegar à sua porta." },
  { icon: HeartHandshake, title: "Atendimento de verdade", text: "A gente cuida de cada pedido como se fosse o primeiro." },
];
export function Highlights() {
  return <section className="highlights-section"><div className="container"><div className="section-heading centered"><div className="eyebrow"><span className="eyebrow-line" /> NOSSO JEITO DE FAZER</div><h2>O segredo está <em>nos detalhes.</em></h2></div><div className="highlight-grid">{items.map(({icon:Icon,title,text})=><article className="highlight-card" key={title}><div className="highlight-icon"><Icon size={25} strokeWidth={1.5}/></div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>;
}
