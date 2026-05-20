import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import logo from "figma:asset/___________.png";

const navLinks = [
  { label: "Главная", href: "#hero" },
  { label: "Продукты", href: "#products" },
  { label: "Как это работает", href: "#how-it-works" },
  { label: "О нас", href: "#about" },
  { label: "Контакты", href: "#footer" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <button onClick={() => scrollTo("#hero")} className="flex items-center gap-3 cursor-pointer">
          <img src={logo} alt="ПОДАРИ" className="h-12 w-auto" />
          <span
            className="text-[#7D2840] hidden sm:block"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem", fontWeight: 600 }}
          >
            ПОДАРИ
          </span>
        </button>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => scrollTo(link.href)}
                className="text-[#2A0A14] hover:text-[#D4607A] transition-colors text-sm"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => scrollTo("#footer")}
          className="hidden md:block px-5 py-2.5 rounded-full text-sm text-white transition-all hover:opacity-90 hover:shadow-md"
          style={{ background: "linear-gradient(135deg, #D4607A, #7D2840)", fontFamily: "'Inter', sans-serif" }}
        >
          Заказать букет
        </button>

        <button onClick={() => setOpen(!open)} className="md:hidden text-[#7D2840]">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white/98 border-t border-pink-100 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="text-left text-[#2A0A14] hover:text-[#D4607A] py-1 text-sm"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("#footer")}
            className="mt-2 px-5 py-2.5 rounded-full text-sm text-white w-full"
            style={{ background: "linear-gradient(135deg, #D4607A, #7D2840)" }}
          >
            Заказать букет
          </button>
        </div>
      )}
    </nav>
  );
}
