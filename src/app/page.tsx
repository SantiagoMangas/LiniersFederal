import { Hero } from "../components/hero"
import { About } from "../components/about"
import { Desafio } from "../components/desafio";
import { Rifas } from "../components/rifas";
import { Donation } from "../components/donation";
import Gallery  from "../components/gallery"
import Contact  from "../components/contact";
import Footer from "../components/footer";
import { Sponsors } from "../components/sponsors";

export default function Home() {
  return (
    <>
     <Hero />
     <About />
     <Desafio />
     <Rifas />
     <Sponsors />
     <Donation />
     <Gallery />
     <Contact />
     <Footer />
    </>
  );
}
