import { ArrowUpRight, Clock3, Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
export function Contact() {
  return <section className="contact-section" id="contato"><div className="container contact-grid"><div className="contact-copy"><div className="eyebrow"><span className="eyebrow-line" /> BATEU A FOME?</div><h2>Seu próximo<br/>favorito está <em>aqui.</em></h2><p>Chame a gente, faça seu pedido e prepare-se para uma experiência cheia de sabor.</p><a className="button button-gold contact-cta" href="https://wa.me/5500000000000" target="_blank" rel="noreferrer"><MessageCircle size={18}/> Pedir pelo WhatsApp <ArrowUpRight size={17}/></a></div>
    <div className="contact-details"><div className="contact-detail"><MapPin/><div><strong>Onde estamos</strong><span>Rua Exemplo, 123 — Centro<br/>Sua cidade / UF</span><a href="https://maps.google.com/?q=ENDERECO_AQUI" target="_blank" rel="noreferrer">Ver no mapa ↗</a></div></div>
      <div className="contact-detail"><Phone/><div><strong>Fale com a gente</strong><span>(00) 00000-0000</span><a href="https://wa.me/5500000000000" target="_blank" rel="noreferrer">Enviar mensagem ↗</a></div></div>
      <div className="contact-detail"><Clock3/><div><strong>Horário de funcionamento</strong><span>Ter a Dom · 18h às 23h<br/>Segunda-feira · fechado</span></div></div>
      <div className="contact-social"><a href="https://instagram.com/SEU_INSTAGRAM" target="_blank" rel="noreferrer"><Instagram size={17}/> Instagram <ArrowUpRight size={15}/></a><a href="https://maps.google.com/?q=ENDERECO_AQUI" target="_blank" rel="noreferrer"><MapPin size={17}/> Google Maps <ArrowUpRight size={15}/></a></div>
    </div></div></section>;
}
