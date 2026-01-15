import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import Services from "./sections/Services";
import Packs from "./sections/Packs";
import Conseils from "./sections/Conseils";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Packs />
        <Conseils />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}