import { Smartphone, Palette, CreditCard, Package } from "lucide-react";

const steps = [
  {
    num: "01",
    icon: Smartphone,
    title: "Подходите к терминалу",
    desc: "После выбора букета подойдите к нашему ИИ-киоску. Загрузите 1–5 фотографий прямо со своего телефона.",
  },
  {
    num: "02",
    icon: Palette,
    title: "Выбираете стиль и текст",
    desc: "5 стилей на выбор: романтика, комикс, акварель, ретро, минимализм. Введите текст до 200 символов.",
  },
  {
    num: "03",
    icon: CreditCard,
    title: "Оплачиваете",
    desc: "«Воспоминание» — 500 ₽, «История» с QR-кодом — 700 ₽. Оплата картой или телефоном на терминале.",
  },
  {
    num: "04",
    icon: Package,
    title: "Получаете открытку",
    desc: "За 2 минуты нейросеть создаёт и печатает уникальную открытку 148×105 мм на бумаге 250 г/м², 300 dpi.",
  },
];

const styles = [
  { name: "Романтика", emoji: "🌸", color: "#F9D5E0" },
  { name: "Комикс", emoji: "💥", color: "#FFE9C0" },
  { name: "Акварель", emoji: "🎨", color: "#D5EAF5" },
  { name: "Ретро", emoji: "📷", color: "#E8DCC8" },
  { name: "Минимализм", emoji: "◻️", color: "#E8E8EC" },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20" style={{ background: "#FDF0F4" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <span
            className="text-[#D4607A] text-xs uppercase tracking-widest"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Процесс
          </span>
          <h2
            className="text-[#2A0A14] mt-2"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 4vw, 2.4rem)", fontWeight: 700 }}
          >
            Как создаётся ИИ-открытка
          </h2>
          <p
            className="text-[#6B4050] mt-3 max-w-lg mx-auto"
            style={{ fontFamily: "'Inter', sans-serif", lineHeight: 1.7 }}
          >
            От фотографии до готовой открытки — всего 2 минуты прямо в нашем магазине
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="relative p-6 rounded-2xl"
                style={{ background: "white", boxShadow: "0 4px 20px rgba(125,40,64,0.07)" }}
              >
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-3 w-6 h-px z-10" style={{ background: "#F2B8C6" }} />
                )}
                <div className="flex items-start gap-3 mb-4">
                  <span
                    className="text-[#F2B8C6]"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.5rem", fontWeight: 700, lineHeight: 1 }}
                  >
                    {step.num}
                  </span>
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-1"
                    style={{ background: "linear-gradient(135deg, #F2B8C6, #D4607A)" }}
                  >
                    <Icon size={18} className="text-white" />
                  </div>
                </div>
                <h3
                  className="text-[#2A0A14] mb-2"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 600 }}
                >
                  {step.title}
                </h3>
                <p className="text-[#6B4050] text-sm" style={{ fontFamily: "'Inter', sans-serif", lineHeight: 1.6 }}>
                  {step.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div
          className="rounded-3xl p-8"
          style={{ background: "linear-gradient(135deg, #7D2840, #D4607A)" }}
        >
          <div className="text-center mb-6">
            <h3
              className="text-white"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 600 }}
            >
              Выберите стиль открытки
            </h3>
            <p className="text-white/70 text-sm mt-1" style={{ fontFamily: "'Inter', sans-serif" }}>
              Нейросеть SDXL + LoRA адаптирована специально для открыток
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {styles.map((s) => (
              <div
                key={s.name}
                className="flex items-center gap-2 px-4 py-2.5 rounded-full cursor-default"
                style={{ background: s.color }}
              >
                <span className="text-lg">{s.emoji}</span>
                <span
                  className="text-[#2A0A14] text-sm"
                  style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
                >
                  {s.name}
                </span>
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/20">
            {[
              { label: "Генерация", value: "20–40 сек" },
              { label: "Печать", value: "30–60 сек" },
              { label: "Итого", value: "< 2 минут" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div
                  className="text-white"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.6rem", fontWeight: 700 }}
                >
                  {s.value}
                </div>
                <div className="text-white/70 text-sm" style={{ fontFamily: "'Inter', sans-serif" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
