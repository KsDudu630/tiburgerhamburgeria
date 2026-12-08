import { ArrowDown, ArrowUpRight, Star } from "lucide-react";

export function Hero() {
  return <section className="hero" id="inicio"><div className="container hero-grid">
    <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line" /> FEITO NA BRASA. FEITO COM PAIXÃO.</div>
      <h1>O sabor que<br />vira <em>paixão.</em></h1>
      <p className="hero-lead">Hambúrguer artesanal feito com ingredientes selecionados. Uma experiência de sabor em cada mordida.</p>
      <div className="hero-actions"><a className="button button-gold" href="#cardapio">Ver cardápio <ArrowUpRight size={18} /></a><a className="button button-outline" href="https://wa.me/5500000000000" target="_blank" rel="noreferrer">Pedir pelo WhatsApp <ArrowUpRight size={18} /></a></div>
      <div className="hero-proof"><div className="proof-stars">{Array.from({length:5},(_,i)=><Star key={i} fill="currentColor" />)}</div><span>Feito para quem leva sabor a sério</span></div>
    </div>
    <div className="hero-visual"><div className="hero-image-frame"><img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=85" alt="Hambúrguer artesanal com queijo derretido e ingredientes frescos" fetchPriority="high" /></div><div className="hero-stamp"><span>100%</span><small>ARTESANAL</small><i>✳</i></div><div className="hero-image-caption"><span>01 / 05</span><span>O clássico da casa</span></div></div>
  </div><a className="scroll-cue" href="#sobre"><span>ROLE PARA DESCOBRIR</span><ArrowDown size={15} /></a></section>;
}
