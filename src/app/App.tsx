import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { UniqueOffer } from "./components/UniqueOffer";
import { Products } from "./components/Products";
import { HowItWorks } from "./components/HowItWorks";
import { About } from "./components/About";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />
      <Hero />
      <UniqueOffer />
      <Products />
      <HowItWorks />
      <About />
      <Footer />
    </div>
  );
}
