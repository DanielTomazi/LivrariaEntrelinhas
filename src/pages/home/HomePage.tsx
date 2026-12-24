import { About } from './sections/About';
import { Bestsellers } from './sections/Bestsellers';
import { Categories } from './sections/Categories';
import { Contact } from './sections/Contact';
import { Features } from './sections/Features';
import { Hero } from './sections/Hero';
import { NewArrivals } from './sections/NewArrivals';
import { Publishers } from './sections/Publishers';
import { Testimonials } from './sections/Testimonials';

export function HomePage() {
  return (
    <>
      <title>Livraria Entrelinhas | Sua jornada literária começa aqui</title>
      <Hero />
      <Features />
      <Bestsellers />
      <Categories />
      <NewArrivals />
      <Publishers />
      <About />
      <Testimonials />
      <Contact />
    </>
  );
}
