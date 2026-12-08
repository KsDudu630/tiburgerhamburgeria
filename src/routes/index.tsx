import { createFileRoute } from "@tanstack/react-router";
import { Header } from "../components/tiburger/header";
import { Hero } from "../components/tiburger/hero";
import { About } from "../components/tiburger/about";
import { Menu } from "../components/tiburger/menu";
import { Highlights } from "../components/tiburger/highlights";
import { Reviews } from "../components/tiburger/reviews";
import { Gallery } from "../components/tiburger/gallery";
import { Contact } from "../components/tiburger/contact";
import { Footer } from "../components/tiburger/footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "TiBurger | Hambúrguer artesanal de verdade" },
      { name: "description", content: "Hambúrguer artesanal feito com ingredientes selecionados. Conheça o cardápio TiBurger e peça o seu." },
      { name: "theme-color", content: "#10100f" },
      { property: "og:title", content: "TiBurger | Hambúrguer artesanal de verdade" },
      { property: "og:description", content: "Sabor marcante, ingredientes selecionados e aquele hambúrguer que dá vontade de repetir." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Home,
});

function Home() {
  return <main><Header /><Hero /><About /><Menu /><Highlights /><Reviews /><Gallery /><Contact /><Footer /></main>;
}
