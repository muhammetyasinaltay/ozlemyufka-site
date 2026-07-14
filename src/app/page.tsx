import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import About from "@/components/About";
import Products from "@/components/Products";
import B2B from "@/components/B2B";
import Recipes from "@/components/Recipes";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="top">
        <Hero />
        <TrustStrip />
        <About />
        <Products />
        <B2B />
        <Recipes />
        <Contact />
      </main>
      <FloatingWhatsApp />
      <Footer />
    </>
  );
}
