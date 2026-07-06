import ScrollToTop from '@/components/ScrollTop/ScrollToTop';
import Hero from '@/components/Hero/Hero';
import About from "@/components/About/About";
import Customization from '@/components/Customization/Customization';
import Trust from "@/components/Trust/Trust";
import Contact from "@/components/Contact/Contact";
import Footer from '@/components/Footer/Footer';

export default function Home() {
  return (
    <>
      <ScrollToTop />
      <Hero />
      <About />
      <Customization />
      <Trust />
      <Contact />
      <Footer /> 
    </>
  );
}