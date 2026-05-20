import { Sparkles, ArrowDown } from "lucide-react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1761571259874-bb4871c44340?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBmbG93ZXIlMjBib3VxdWV0JTIwcm9zZXMlMjBwaW5rfGVufDF8fHx8MTc3OTMxNjUyNnww&ixlib=rb-4.1.0&q=80&w=1080";

export function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      />
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(42,10,20,0.82) 0%, rgba(125,40,64,0.65) 50%, rgba(212,96,122,0.4) 100%)" }} />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16">
        <div className="max-w-2xl">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 border border-white/30"
            style={{ background: "rgba(255,255,255,0.12)", backdropFilter: "blur(8px)" }}
          >
            <Sparkles size={14} className="text-[#F2B8C6]" />
            <span className="text-white/90 text-xs" style={{ fontFamily: "'Inter', sans-serif", letterSpacing: "0.08em" }}>
              ЕДИНСТВЕННЫЕ В МОСКВЕ — ЦВЕТЫ + ИИ-ОТКРЫТКА
            </span>
          </div>

          <h1
            className="text-white mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            Цветы завянут —<br />
            <span style={{ color: "#F2B8C6", fontStyle: "italic" }}>воспоминание останется</span>
          </h1>

          <p
            className="text-white/80 mb-8 max-w-xl"
            style={{ fontFamily: "'Inter', sans-serif", fontSize: "1.05rem", lineHeight: 1.7 }}
          >
            Премиальный цветочный салон в Москве. За 2 минуты нейросеть создаёт
            уникальную открытку по вашему фото прямо в нашем магазине.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => scrollTo("#products")}
              className="px-7 py-3.5 rounded-full text-white transition-all hover:shadow-lg hover:scale-105"
              style={{ background: "linear-gradient(135deg, #D4607A, #7D2840)", fontFamily: "'Inter', sans-serif" }}
            >
              Смотреть букеты
            </button>
            <button
              onClick={() => scrollTo("#how-it-works")}
              className="px-7 py-3.5 rounded-full text-white border border-white/40 transition-all hover:bg-white/10"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Как работает ИИ-открытка
            </button>
          </div>

          <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/20">
            {[
              { value: "2 мин", label: "время создания открытки" },
              { value: "5 стилей", label: "ИИ-генерации" },
              { value: "300 dpi", label: "качество печати" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  className="text-white"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.6rem", fontWeight: 700 }}
                >
                  {stat.value}
                </div>
                <div className="text-white/60 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={() => scrollTo("#utp")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
      >
        <ArrowDown size={28} />
      </button>
    </section>
  );
}
