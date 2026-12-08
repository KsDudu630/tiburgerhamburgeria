import { Star } from "lucide-react";
const reviews = [
  { quote: "Melhor hambúrguer que já pedi! Dá para sentir o cuidado nos ingredientes e no preparo.", name: "Mariana S." },
  { quote: "O pão é macio, a carne suculenta e o molho é sensacional. Já virou meu favorito!", name: "Lucas R." },
  { quote: "Atendimento ótimo e tudo chegou quentinho. Experiência completa, do pedido à última mordida.", name: "Camila P." },
];
export function Reviews() {
  return <section className="section reviews-section" id="avaliacoes"><div className="container"><div className="section-heading centered"><div className="eyebrow"><span className="eyebrow-line" /> QUEM PROVA, RECOMENDA</div><h2>Palavra de quem <em>já experimentou.</em></h2><p>O melhor ingrediente é ver você voltando.</p></div><div className="review-grid">{reviews.map(review=><article className="review-card" key={review.name}><div className="review-stars" aria-label="5 de 5 estrelas">{Array.from({length:5},(_,i)=><Star key={i} size={15} fill="currentColor"/>)}</div><blockquote>“{review.quote}”</blockquote><div className="review-person"><span className="review-avatar">{review.name.charAt(0)}</span><div><strong>{review.name}</strong><small>Cliente TiBurger · avaliação ilustrativa</small></div></div></article>)}</div><p className="reviews-disclaimer">Depoimentos ilustrativos para apresentação do site.</p></div></section>;
}
