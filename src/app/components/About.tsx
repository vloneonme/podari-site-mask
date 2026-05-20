import { ShieldCheck, Award, Clock, MapPin } from "lucide-react";

const pillars = [
  { icon: Clock, title: "2 минуты", desc: "Полный цикл: фото → генерация → печать. Уникально для рынка Москвы." },
  { icon: Award, title: "300 dpi", desc: "Профессиональная печать на бумаге 250 г/м² — качество фотолаборатории." },
  { icon: ShieldCheck, title: "Патент", desc: "Технология в процессе патентования. Сайт с конструктором открыток разработан и готов." },
  { icon: MapPin, title: "Москва", desc: "Единственный в Москве сервис, объединяющий цветы и моментальную ИИ-печать." },
];

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span
              className="text-[#D4607A] text-xs uppercase tracking-widest"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              О проекте
            </span>
            <h2
              className="text-[#2A0A14] mt-2 mb-5"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 4vw, 2.4rem)", fontWeight: 700, lineHeight: 1.25 }}
            >
              Премиальный цветочный салон
              с технологией будущего
            </h2>
            <p
              className="text-[#6B4050] mb-5"
              style={{ fontFamily: "'Inter', sans-serif", lineHeight: 1.75 }}
            >
              Проект <strong>«ПОДАРИ»</strong> — это не просто цветочный магазин. Это первый в Москве сервис,
              где вы можете выбрать роскошный букет и тут же создать уникальную персонализированную открытку
              с помощью нейросети прямо в магазине.
            </p>
            <p
              className="text-[#6B4050] mb-8"
              style={{ fontFamily: "'Inter', sans-serif", lineHeight: 1.75 }}
            >
              Клиент подходит к нашему ИИ-терминалу, загружает фотографии, выбирает стиль — и через
              2 минуты держит в руках открытку, которую не найти нигде в мире. Такой подарок помнят годами.
            </p>

            <blockquote
              className="border-l-4 pl-5 py-2 italic text-[#7D2840]"
              style={{ borderColor: "#D4607A", fontFamily: "'Playfair Display', serif", fontSize: "1.1rem" }}
            >
              «Цветы завянут — воспоминание останется на годы»
            </blockquote>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {pillars.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="p-5 rounded-2xl"
                style={{ background: "#FDF0F4", border: "1px solid #F2D6DE" }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: "linear-gradient(135deg, #D4607A, #7D2840)" }}
                >
                  <Icon size={18} className="text-white" />
                </div>
                <div
                  className="text-[#2A0A14] mb-1"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", fontWeight: 700 }}
                >
                  {title}
                </div>
                <div className="text-[#6B4050] text-sm" style={{ fontFamily: "'Inter', sans-serif", lineHeight: 1.5 }}>
                  {desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
