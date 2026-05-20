import { useState } from "react";
import { Flower2, Sparkles, QrCode, Gift } from "lucide-react";

const BOUQUET_CLASSIC =
  "https://images.unsplash.com/photo-1768139514635-251db5b5d178?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBmbG93ZXIlMjBib3VxdWV0JTIwcm9zZXMlMjBwaW5rfGVufDF8fHx8MTc3OTMxNjUyNnww&ixlib=rb-4.1.0&q=80&w=1080";

const BOUQUET_PREMIUM =
  "https://images.unsplash.com/photo-1765399301689-404d702a9b10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBmbG93ZXIlMjBib3VxdWV0JTIwcm9zZXMlMjBwaW5rfGVufDF8fHx8MTc3OTMxNjUyNnww&ixlib=rb-4.1.0&q=80&w=1080";

const POSTCARD_IMAGE =
  "https://images.unsplash.com/photo-1577744607865-d87ba1357cb9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVldGluZyUyMGNhcmQlMjBwb3N0Y2FyZCUyMGJlYXV0aWZ1bCUyMGdpZnR8ZW58MXx8fHwxNzc5MzE2NTMxfDA&ixlib=rb-4.1.0&q=80&w=1080";

type Product = {
  id: string;
  category: "bouquet" | "card" | "gift";
  icon: React.ElementType;
  badge?: string;
  image: string;
  name: string;
  description: string;
  price: string;
  margin: string;
  details: string[];
  tag: string;
};

const products: Product[] = [
  {
    id: "classic",
    category: "bouquet",
    icon: Flower2,
    image: BOUQUET_CLASSIC,
    name: 'Букет «Классический»',
    description: "25 роз голландских с зеленью в крафтовой упаковке. Классическое элегантное решение.",
    price: "6 000 ₽",
    margin: "57,5%",
    details: ["25 роз голландских", "Зелень (аспарагус, рускус)", "Крафт + лента", "Работа флориста"],
    tag: "Хит продаж",
  },
  {
    id: "premium",
    category: "bouquet",
    icon: Flower2,
    badge: "Премиум",
    image: BOUQUET_PREMIUM,
    name: 'Букет «Премиальный»',
    description: "Пионовидные розы, гортензия, эустома с эвкалиптом — для особых случаев.",
    price: "8 000 ₽",
    margin: "47%",
    details: ["15 пионовидных роз", "3 гортензии", "5 эустом", "Эвкалипт + лён"],
    tag: "Для особых случаев",
  },
  {
    id: "memory",
    category: "card",
    icon: Sparkles,
    image: POSTCARD_IMAGE,
    name: 'ИИ-открытка «Воспоминание»',
    description: "1 фото → нейросеть создаёт уникальную открытку за 2 минуты. 5 стилей на выбор.",
    price: "500 ₽",
    margin: "70%",
    details: ["1 фото", "5 стилей: романтика, комикс, акварель, ретро, минимализм", "Текст до 200 символов", "Формат 148×105 мм"],
    tag: "Хит",
  },
  {
    id: "story",
    category: "card",
    icon: QrCode,
    badge: "С QR-кодом",
    image: POSTCARD_IMAGE,
    name: 'ИИ-открытка «История»',
    description: "3–5 фото + QR-код на видео-слайдшоу 15–20 сек с музыкой. Хранение 1 год.",
    price: "700 ₽",
    margin: "71%",
    details: ["3–5 фото", "QR-код на видео с музыкой", "Хранение 1 год на облаке", "Стили: романтика, семейный, торжественный"],
    tag: "Премиум-эмоция",
  },
  {
    id: "gift-classic",
    category: "gift",
    icon: Gift,
    badge: "−20%",
    image: BOUQUET_CLASSIC,
    name: "Подарочный набор — Классика",
    description: "Букет «Классический» + ИИ-открытка «Воспоминание» со скидкой 20%.",
    price: "5 200 ₽",
    margin: "–",
    details: ["Букет «Классический» 6 000 ₽", "ИИ-открытка «Воспоминание» 500 ₽", "Скидка 20% на весь набор", "Итого выгода: 1 300 ₽"],
    tag: "Выгодно",
  },
  {
    id: "gift-premium",
    category: "gift",
    icon: Gift,
    badge: "−20%",
    image: BOUQUET_PREMIUM,
    name: "Подарочный набор — Премиум",
    description: "Букет «Премиальный» + ИИ-открытка «История» с QR-кодом со скидкой 20%.",
    price: "6 960 ₽",
    margin: "–",
    details: ["Букет «Премиальный» 8 000 ₽", "ИИ-открытка «История» 700 ₽", "Скидка 20% на весь набор", "Итого выгода: 1 740 ₽"],
    tag: "Максимум эмоций",
  },
];

const categories = [
  { id: "all", label: "Все" },
  { id: "bouquet", label: "Букеты" },
  { id: "card", label: "ИИ-открытки" },
  { id: "gift", label: "Подарочные наборы" },
];

export function Products() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = activeCategory === "all" ? products : products.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <span
            className="text-[#D4607A] text-xs uppercase tracking-widest"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Ассортимент
          </span>
          <h2
            className="text-[#2A0A14] mt-2"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 4vw, 2.4rem)", fontWeight: 700 }}
          >
            Наши продукты
          </h2>
          <p
            className="text-[#6B4050] mt-3 max-w-xl mx-auto"
            style={{ fontFamily: "'Inter', sans-serif", lineHeight: 1.7 }}
          >
            Цветы ручной работы и персонализированные открытки с ИИ — всё для незабываемого подарка
          </p>
        </div>

        <div className="flex justify-center gap-2 mb-10 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="px-5 py-2 rounded-full text-sm transition-all"
              style={{
                fontFamily: "'Inter', sans-serif",
                background: activeCategory === cat.id ? "linear-gradient(135deg, #D4607A, #7D2840)" : "#F7EEF1",
                color: activeCategory === cat.id ? "white" : "#7D2840",
                fontWeight: activeCategory === cat.id ? 600 : 400,
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => {
            const Icon = product.icon;
            return (
              <div
                key={product.id}
                className="rounded-2xl overflow-hidden flex flex-col"
                style={{ background: "white", boxShadow: "0 4px 24px rgba(125,40,64,0.08)", border: "1px solid #F2D6DE" }}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(42,10,20,0.5) 0%, transparent 50%)" }} />
                  {product.badge && (
                    <div
                      className="absolute top-3 right-3 px-3 py-1 rounded-full text-white text-xs"
                      style={{ background: "linear-gradient(135deg, #D4607A, #7D2840)", fontFamily: "'Inter', sans-serif", fontWeight: 600 }}
                    >
                      {product.badge}
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3">
                    <span
                      className="text-white/80 text-xs px-2 py-1 rounded-full"
                      style={{ background: "rgba(255,255,255,0.15)", backdropFilter: "blur(4px)", fontFamily: "'Inter', sans-serif" }}
                    >
                      {product.tag}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "#FDE8EE" }}
                    >
                      <Icon size={14} className="text-[#D4607A]" />
                    </div>
                    <h3
                      className="text-[#2A0A14]"
                      style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", fontWeight: 600 }}
                    >
                      {product.name}
                    </h3>
                  </div>

                  <p
                    className="text-[#6B4050] text-sm mb-4 flex-1"
                    style={{ fontFamily: "'Inter', sans-serif", lineHeight: 1.6 }}
                  >
                    {product.description}
                  </p>

                  <ul className="mb-4 space-y-1">
                    {product.details.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-xs text-[#6B4050]" style={{ fontFamily: "'Inter', sans-serif" }}>
                        <span className="text-[#D4607A] mt-0.5 flex-shrink-0">✦</span>
                        {d}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between pt-4 border-t border-pink-50">
                    <span
                      className="text-[#7D2840]"
                      style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700 }}
                    >
                      {product.price}
                    </span>
                    <button
                      className="px-4 py-2 rounded-full text-sm text-white transition-all hover:shadow-md hover:opacity-90"
                      style={{ background: "linear-gradient(135deg, #D4607A, #7D2840)", fontFamily: "'Inter', sans-serif" }}
                    >
                      Заказать
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
