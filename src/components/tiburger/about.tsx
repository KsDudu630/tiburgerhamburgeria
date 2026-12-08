import { ArrowUpRight } from "lucide-react";

export function About() {
  return <section className="section about-section" id="sobre"><div className="container about-grid">
    <div className="about-photo"><img src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1000&q=80" alt="Hambúrguer artesanal preparado com ingredientes frescos" loading="lazy" /><div className="photo-note"><span>DESDE O PRIMEIRO DIA</span><strong>Paixão em<br />cada detalhe.</strong></div></div>
    <div className="about-copy"><div className="eyebrow"><span className="eyebrow-line" /> MAIS QUE UM HAMBÚRGUER</div><h2>O cuidado está<br />em <em>cada camada.</em></h2>
      <p className="section-lead">Acreditamos que um hambúrguer extraordinário começa muito antes da primeira mordida.</p>
      <p>Na TiBurger, cada detalhe importa. Selecionamos ingredientes frescos, trabalhamos com carnes de qualidade e valorizamos o pão artesanal para criar combinações cheias de personalidade. Tudo preparado com cuidado, respeito ao sabor e aquele toque especial que faz você querer voltar.</p>
      <p>Mais do que servir hambúrgueres, queremos proporcionar bons momentos — com qualidade no prato e atenção em cada atendimento.</p>
      <a className="text-link" href="#cardapio">Conheça nosso cardápio <ArrowUpRight size={17} /></a>
      <div className="about-stats"><div><strong>100%</strong><span>Feito com cuidado</span></div><div><strong>1</strong><span>Paixão: sabor de verdade</span></div></div>
    </div>
  </div></section>;
}
