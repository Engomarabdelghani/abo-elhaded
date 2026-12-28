import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import type { MenuCategory } from "../types/menu";
import { formatOfferDay, getOfferStatus } from "../utils/offer";
import { useNow } from "../utils/useNow";
import SectionTitle from "./SectionTitle";

type Props = {
  categories: MenuCategory[];
};

function fmt(n: number) {
  return n.toLocaleString("ar-EG");
}

function Countdown({ endDate, label }: { endDate: string; label: string }) {
  const now = useNow();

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
      <p className="mb-2 text-center text-xs font-bold text-cream-dim">{label}</p>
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
  const now = useNow();
  // أي صنف عليه isOffer:true ولسه عرضه مخلصش (شغال أو جاي)
  const offers = categories.flatMap((cat) =>
    cat.items
      .map((item) => ({ item, categoryName: cat.name, status: getOfferStatus(item, now) }))
      .filter((o) => o.status === "active" || o.status === "upcoming")
  );

  if (offers.length === 0) return null;

  return (
    <section id="offers" className="relative py-16 sm:py-20 px-4">
      <SectionTitle title="عروضنا" subtitle="لفترة محدودة" />

      <div className="mt-10 mx-auto flex w-full max-w-5xl flex-col gap-8" dir="rtl">
        {offers.map(({ item, categoryName, status }) => {
          const { price, offerPrice } = item;
          const hasDiscount = typeof price === "number" && typeof offerPrice === "number" && price > offerPrice;
          const dayOnly = item.offerStartDate ? `يوم ${formatOfferDay(item.offerStartDate)} فقط` : null;

          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden rounded-3xl border border-gold/40 bg-gradient-to-b from-burgundy/60 to-char shadow-2xl shadow-black/40"
            >
              <div className="flex items-center justify-center gap-2 bg-ember px-4 py-2.5 font-display text-sm sm:text-base font-extrabold text-cream">
                <Flame size={16} fill="currentColor" />
                {dayOnly ?? "عرض لفترة محدودة"}
              </div>

              <div className="md:flex">
                {item.image && (
                  <img src={item.image} alt={item.name} className="aspect-[16/10] w-full object-cover md:aspect-auto md:w-2/5" />
                )}

                <div className="flex-1 p-5 sm:p-8">
                  <p className="text-xs text-cream-dim">{categoryName}</p>
                  <h3 className="mt-1 font-display text-2xl sm:text-3xl font-black text-cream">{item.name}</h3>

                  {item.description && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {item.description.split("+").map((part) => (
                        <li key={part} className="rounded-full border border-gold/25 bg-black/20 px-3 py-1.5 text-sm text-cream">
                          {part.trim()}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <span className="font-display text-4xl sm:text-5xl font-black text-gold">
                      {fmt(offerPrice ?? price ?? 0)} ج
                    </span>
                    {hasDiscount && (
                      <>
                        <span className="text-lg text-cream-dim/60 line-through">{fmt(price)} ج</span>
                        <span className="rounded-lg bg-ember px-3 py-1 font-display text-sm font-extrabold text-cream">
                          خصم {fmt(Math.floor((1 - offerPrice / price) * 100))}٪
                        </span>
                      </>
                    )}
                  </div>

                  {status === "upcoming" && item.offerStartDate ? (
                    <Countdown endDate={item.offerStartDate} label="العرض يبدأ خلال" />
                  ) : (
                    item.offerEndDate && <Countdown endDate={item.offerEndDate} label="ينتهي العرض خلال" />
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
