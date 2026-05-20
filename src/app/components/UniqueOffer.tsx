import { Zap, Camera, Printer, Star } from "lucide-react";

const SHOP_IMAGE =
  "https://images.unsplash.com/photo-1758789875643-d65136199a26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmbG93ZXIlMjBzaG9wJTIwZWxlZ2FudCUyMGludGVyaW9yfGVufDF8fHx8MTc3OTMxNjUyNnww&ixlib=rb-4.1.0&q=80&w=1080";

const features = [
  { icon: Camera, title: "Загружаете фото", desc: "1–5 фотографий с вашего телефона" },
  { icon: Zap, title: "ИИ создаёт открытку", desc: "20–40 секунд генерации SDXL + LoRA" },
  { icon: Printer, title: "Получаете на руки", desc: "Печать 300 dpi на бумаге 250 г/м² за 30–60 сек" },
  { icon: Star, title: "Неповторимо", desc: "Каждая открытка уникальна — патент в оформлении" },
];

export function UniqueOffer() {
  return (
    <section id="utp" className="py-20" style={{ background: "#FDF0F4" }}>
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span
              className="text-[#D4607A] text-xs uppercase tracking-widest"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Наша суперсила
            </span>
            <h2
              className="text-[#2A0A14] mt-2 mb-4"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 700, lineHeight: 1.25 }}
            >
              Единственные в Москве,
              кто за 2 минуты создаёт
              открытку по вашему фото
            </h2>
            <p
              className="text-[#6B4050] mb-8"
              style={{ fontFamily: "'Inter', sans-serif", lineHeight: 1.7 }}
            >
              Доплата за уникальность — всего <strong>500 рублей</strong>. Клиент выбирает
              стиль: романтика, комикс, акварель, ретро или минимализм — и получает открытку,
              которую сохранит на годы.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {features.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="p-4 rounded-2xl"
                  style={{ background: "white", boxShadow: "0 2px 12px rgba(212,96,122,0.08)" }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                    style={{ background: "linear-gradient(135deg, #F2B8C6, #D4607A)" }}
                  >
                    <Icon size={18} className="text-white" />
                  </div>
                  <div
                    className="text-[#2A0A14] mb-1"
                    style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.9rem" }}
                  >
                    {title}
                  </div>
                  <div className="text-[#6B4050] text-xs" style={{ fontFamily: "'Inter', sans-serif", lineHeight: 1.5 }}>
                    {desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div
              className="rounded-3xl overflow-hidden aspect-[4/5]"
              style={{ boxShadow: "0 20px 60px rgba(125,40,64,0.2)" }}
            >
              <img
                src={SHOP_IMAGE}
                alt="Цветочный магазин ПОДАРИ"
                className="w-full h-full object-cover"
              />
            </div>
            <div
              className="absolute -bottom-5 -left-5 px-5 py-4 rounded-2xl"
              style={{ background: "linear-gradient(135deg, #7D2840, #D4607A)", boxShadow: "0 8px 30px rgba(125,40,64,0.35)" }}
            >
              <div
                className="text-white text-xl"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}
              >
                500 ₽
              </div>
              <div className="text-white/80 text-xs" style={{ fontFamily: "'Inter', sans-serif" }}>
                за уникальную открытку
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
