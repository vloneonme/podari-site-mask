import { Phone, Mail, MapPin, Instagram, Send } from "lucide-react";
import logo from "figma:asset/___________.png";

export function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer id="footer" style={{ background: "#2A0A14" }}>
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img src={logo} alt="ПОДАРИ" className="h-14 w-auto" style={{ filter: "brightness(1.1)" }} />
              <span
                className="text-white"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700 }}
              >
                ПОДАРИ
              </span>
            </div>
            <p
              className="text-white/60 mb-6 max-w-xs"
              style={{ fontFamily: "'Inter', sans-serif", lineHeight: 1.7 }}
            >
              Единственный в Москве премиальный цветочный салон с ИИ-терминалом для создания
              персонализированных открыток за 2 минуты.
            </p>
            <p
              className="text-[#F2B8C6] italic"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "0.95rem" }}
            >
              «Цветы завянут — воспоминание останется»
            </p>
          </div>

          <div>
            <h4
              className="text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
            >
              Навигация
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Главная", href: "#hero" },
                { label: "Продукты", href: "#products" },
                { label: "Как это работает", href: "#how-it-works" },
                { label: "О нас", href: "#about" },
              ].map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-white/60 hover:text-[#F2B8C6] transition-colors text-sm"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              className="text-white mb-4"
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}
            >
              Контакты
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-[#D4607A] mt-0.5 flex-shrink-0" />
                <span className="text-white/60 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                  Москва, цветочный салон «ПОДАРИ»
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#D4607A] flex-shrink-0" />
                <a href="tel:+74951234567" className="text-white/60 hover:text-[#F2B8C6] transition-colors text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                  +7 (495) 123-45-67
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#D4607A] flex-shrink-0" />
                <a href="mailto:hello@podari.moscow" className="text-white/60 hover:text-[#F2B8C6] transition-colors text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                  hello@podari.moscow
                </a>
              </li>
            </ul>

            <div className="flex gap-3 mt-6">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Send, label: "Telegram" },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:opacity-80"
                  style={{ background: "rgba(212,96,122,0.2)" }}
                >
                  <Icon size={16} className="text-[#D4607A]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4"
          style={{ borderColor: "rgba(255,255,255,0.08)" }}
        >
          <p className="text-white/30 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
            © 2024 ПОДАРИ. Все права защищены.
          </p>
          <p className="text-white/30 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>
            Технология ИИ-открыток — патент в процессе оформления
          </p>
        </div>
      </div>

      <div
        className="py-5 text-center"
        style={{ background: "rgba(0,0,0,0.3)" }}
      >
        <p
          className="text-white/50 text-sm"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          Пн–Вс 09:00–21:00 · Доставка по Москве и МО
        </p>
      </div>
    </footer>
  );
}
