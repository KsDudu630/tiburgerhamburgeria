import { useState } from "react";
import { Plus, ArrowUpRight } from "lucide-react";

const categories = ["Todos", "Smash Burgers", "Hambúrgueres Especiais", "Porções", "Batatas", "Bebidas"];
const products = [
  { name: "Smash Clássico", category: "Smash Burgers", description: "Dois smash burgers, queijo cheddar, picles e molho da casa.", price: "R$ 28,90", image: "photo-1568901346375-23c9450c58cd", tag: "MAIS PEDIDO" },
  { name: "Double Bacon", category: "Smash Burgers", description: "Dois discos bovinos, cheddar cremoso e bacon crocante.", price: "R$ 34,90", image: "photo-1553979459-d2229ba7433a" },
  { name: "TiBurger Supremo", category: "Hambúrgueres Especiais", description: "Blend selecionado, queijo prato, cebola caramelizada e barbecue.", price: "R$ 39,90", image: "photo-1550547660-d9450f859349", tag: "DA CASA" },
  { name: "Cheese Salad", category: "Hambúrgueres Especiais", description: "Carne artesanal, queijo, alface crocante, tomate e molho especial.", price: "R$ 32,90", image: "photo-1571091718767-18b5b1457add" },
  { name: "Onion Rings", category: "Porções", description: "Anéis de cebola empanados, dourados e crocantes.", price: "R$ 19,90", image: "photo-1639024471283-03518883512d" },
  { name: "Batata Ti", category: "Batatas", description: "Batatas rústicas com páprica e maionese artesanal.", price: "R$ 22,90", image: "photo-1573080496219-bb080dd4f877" },
  { name: "Batata Cheddar & Bacon", category: "Batatas", description: "Batata sequinha coberta com cheddar e bacon crocante.", price: "R$ 27,90", image: "photo-1518013431117-eb1465fa5752" },
  { name: "Milk-shake", category: "Bebidas", description: "Cremoso, gelado e feito para acompanhar seu burger.", price: "R$ 18,90", image: "photo-1572490122747-3968b75cc699" },
];

export function Menu() {
  const [active, setActive] = useState("Todos");
  const visible = products.filter(item => active === "Todos" || item.category === active);
  return <section className="section menu-section" id="cardapio"><div className="container">
    <div className="section-heading centered"><div className="eyebrow"><span className="eyebrow-line" /> ESCOLHA O SEU FAVORITO</div><h2>Feito para <em>dar água na boca.</em></h2><p>Ingredientes de verdade, combinações irresistíveis e muito sabor.</p></div>
    <div className="menu-tabs" role="group" aria-label="Filtrar cardápio por categoria">{categories.map(category=><button key={category} className={active===category?"active":""} onClick={()=>setActive(category)} aria-pressed={active===category}>{category}</button>)}</div>
    <div className="product-grid">{visible.map(item=><article className="product-card" key={item.name}><div className="product-image"><img src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=700&q=80`} alt={item.name} loading="lazy" />{item.tag&&<span className="product-tag">{item.tag}</span>}<a className="product-add" href="https://wa.me/5500000000000" target="_blank" rel="noreferrer" aria-label={`Pedir ${item.name} pelo WhatsApp`}><Plus size={20}/></a></div><div className="product-info"><div className="product-category">{item.category}</div><div className="product-title-row"><h3>{item.name}</h3><strong>{item.price}</strong></div><p>{item.description}</p></div></article>)}</div>
    <div className="menu-bottom"><span>* Imagens ilustrativas. Preços de exemplo sujeitos a alteração.</span><a className="button button-outline dark-outline" href="https://wa.me/5500000000000" target="_blank" rel="noreferrer">Quero fazer meu pedido <ArrowUpRight size={17}/></a></div>
  </div></section>;
}
