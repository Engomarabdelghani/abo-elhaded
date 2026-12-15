import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { useEffect, useState } from "react";
import type { MenuCategory } from "../types/menu";
import { isOfferActive } from "../utils/offer";
import SectionTitle from "./SectionTitle";

type Props = {
  categories: MenuCategory[];
};

function fmt(n: number) {
  return n.toLocaleString("ar-EG");
}

function Countdown({ endDate }: { endDate: string }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const remaining = Math.max(0, new Date(endDate).getTime() - now);
  const totalSeconds = Math.floor(remaining / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const units = [
    { value: days, label: "يوم" },
    { value: hours, label: "ساعة" },
    { value: minutes, label: "دقيقة" },
    { value: seconds, label: "ثانية" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: -8 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-4 w-full rounded-xl border border-gold/30 bg-gradient-to-l from-burgundy/70 via-black/20 to-burgundy/70 px-2 py-3"
      dir="rtl"
    >
      <p className="mb-2 text-center text-xs font-bold text-cream-dim">ينتهي العرض خلال</p>
      <div className="grid grid-cols-4 gap-1.5">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="relative flex min-h-14 flex-col items-center justify-center overflow-hidden rounded-lg border border-gold/15 bg-black/20 px-1"
          >
            <span className="absolute inset-x-3 top-0 h-px bg-gradient-to-l from-transparent via-gold/70 to-transparent" />
            <span className="font-display text-xl sm:text-2xl font-black text-gold tabular-nums">
              {unit.value.toLocaleString("ar-EG", { minimumIntegerDigits: 2 })}
            </span>
            <span className="mt-1 text-[10px] sm:text-xs text-cream-dim">{unit.label}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default function OffersSection({ categories }: Props) {
  // يجمع أي صنف عليه isOffer:true من أي فئة تلقائيًا — مفيش داعي
  // لتكرار البيانات أو تعديل أي حاجة تانية غير الصنف نفسه في menu.ts
  const offers = categories.flatMap((cat) =>
    cat.items.filter(isOfferActive).map((item) => ({ item, categoryName: cat.name }))
  );

  if (offers.length === 0) return null;

  return (
    <section id="offers" className="relative py-16 sm:py-20 px-4">
      <SectionTitle title="عروضنا" subtitle="لفترة محدودة" />

      <div
        className={`mt-10 mx-auto grid gap-5 ${
          offers.length === 1
            ? "w-full max-w-4xl grid-cols-1"
            : "w-full max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        }`}
      >
        {offers.map(({ item, categoryName }, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            className={`relative rounded-2xl border-2 border-ember/50 bg-gradient-to-b from-ember/10 to-char/50 overflow-hidden shadow-xl shadow-black/20 ${
              offers.length === 1 ? "md:flex md:min-h-[320px]" : ""
            }`}
          >
            <span className="absolute top-3 end-3 z-10 bg-ember text-cream text-xs font-display font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-lg">
              <Flame size={12} fill="currentColor" />
              عرض
            </span>

            {item.image && (
              <div
                className={`relative overflow-hidden bg-char ${
                  offers.length === 1
                    ? "aspect-[16/10] md:w-[48%] md:aspect-auto md:min-h-[320px]"
                    : "aspect-[16/10]"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-char/95 to-transparent" />
              </div>
            )}

            <div className={`p-5 ${offers.length === 1 ? "md:flex md:w-[52%] md:flex-col md:justify-center md:p-8" : ""}`}>
              <p className="text-cream-dim text-xs mb-1">{categoryName}</p>
              <h3 className="font-display font-extrabold text-xl text-cream mb-1">{item.name}</h3>
              {item.description && (
                <p className="text-cream-dim text-sm mb-3 leading-relaxed">{item.description}</p>
              )}

              <div className="flex items-baseline gap-2 mt-2">
                {typeof item.offerPrice === "number" ? (
                  <>
                    <span className="font-display font-extrabold text-gold text-2xl">
                      {fmt(item.offerPrice)} ج
                    </span>
                    {typeof item.price === "number" && item.price !== item.offerPrice && (
                      <span className="text-cream-dim/60 text-sm line-through">{fmt(item.price)} ج</span>
                    )}
                  </>
                ) : (
                  typeof item.price === "number" && (
                    <span className="font-display font-extrabold text-gold text-2xl">
                      {fmt(item.price)} ج
                    </span>
                  )
                )}
              </div>
              {item.offerEndDate && <Countdown endDate={item.offerEndDate} />}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
