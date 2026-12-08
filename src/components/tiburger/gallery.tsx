const photos = [
  ["photo-1568901346375-23c9450c58cd", "Burger clássico com queijo"],
  ["photo-1553979459-d2229ba7433a", "Hambúrguer artesanal"],
  ["photo-1550547660-d9450f859349", "Burger com pão artesanal"],
  ["photo-1573080496219-bb080dd4f877", "Porção de batatas fritas"],
  ["photo-1639024471283-03518883512d", "Anéis de cebola"],
];
export function Gallery() {
  return <section className="gallery-section"><div className="container"><div className="gallery-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> UM FESTIVAL DE SABORES</div><h2>Olhos que <em>comem.</em></h2></div><p>Tem coisa que a gente sente só de olhar.<br/>Imagina na primeira mordida.</p></div><div className="gallery-grid">{photos.map(([id,alt],i)=><div className={`gallery-item gallery-item-${i+1}`} key={id}><img src={`https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`} alt={alt} loading="lazy"/></div>)}</div></div></section>;
}
