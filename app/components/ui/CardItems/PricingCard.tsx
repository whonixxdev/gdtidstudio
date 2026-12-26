"use client";

import { AnimatePresence, motion } from "motion/react";
import { Check, X, type LucideIcon } from "lucide-react";
import { clsx } from "clsx";

export type Currency = "USD" | "IDR";

export type CardItemProps = {
  currency: Currency;
};

type Tone = "plain" | "rose" | "platinum";

type PricingCardProps = CardItemProps & {
  name: string;
  icon?: LucideIcon;
  badge?: string;
  description: string;
  priceIdr: number;
  priceNote: string;
  cta: string;
  features: string[];
  excluded?: string[];
  tone: Tone;
};

const IDR_PER_USD = 18400;
const WHATSAPP_NUMBER = "6280000000000";

const formatPrice = (value: number, currency: Currency) =>
  currency === "USD"
    ? `$${Math.round(value / IDR_PER_USD).toLocaleString("en-US")}`
    : `Rp${value.toLocaleString("id-ID")}`;

const frame: Record<Tone, string> = {
  plain: "bg-black/10 dark:bg-white/15",
  rose: "bg-[linear-gradient(160deg,#e9a8c9,#e6d3dc_45%,#c9789f)] dark:bg-[linear-gradient(160deg,#f5f3ee,#6b4a5a_45%,#e9a8c9)]",
  platinum:
    "bg-[linear-gradient(160deg,#8f83d6,#d5d7de_35%,#8fbfc0_65%,#7d8fa8)] dark:bg-[linear-gradient(160deg,#c9c2f5,#4a4c52_35%,#e8f4f2_65%,#7d8fa8)]",
};

const surface: Record<Tone, string> = {
  plain: "bg-[#f8f7f4] dark:bg-[#1a1a1c]",
  rose: "bg-[linear-gradient(180deg,#fdf0f5,#fbf8f8)] dark:bg-[linear-gradient(180deg,#1d1418,#161215)]",
  platinum:
    "bg-[linear-gradient(105deg,#f1f0f8_15%,#ffffff_48%,#eaf3f3_80%)] dark:bg-[linear-gradient(105deg,#1c1d20_15%,#36383c_48%,#1f2124_80%)]",
};

const button: Record<Tone, string> = {
  plain: "bg-foreground text-background hover:opacity-90",
  rose: "bg-[linear-gradient(90deg,#f8d3e4,#e58bb4)] text-black hover:brightness-105 dark:bg-[linear-gradient(90deg,#fdfbfa_45%,#eba6c8)]",
  platinum:
    "bg-[linear-gradient(100deg,#c4b8f5,#e4e1fb_30%,#cfe9e8_65%,#a9d8dc)] text-black hover:brightness-105 dark:bg-[linear-gradient(100deg,#c4b8f5,#ffffff_30%,#e4efee_65%,#a9d8dc)]",
};

export default function PricingCard({
  currency,
  name,
  icon: Icon,
  badge,
  description,
  priceIdr,
  priceNote,
  cta,
  features,
  excluded = [],
  tone,
}: PricingCardProps) {
  const message = encodeURIComponent(`Hello, I am interested in the ${name} website package.`);

  return (
    <article className={clsx("flex h-full rounded-[20px] p-px", frame[tone])}>
      <div className={clsx("flex w-full flex-col rounded-[19px] p-6 transition-colors duration-500", surface[tone])}>
        <header className="min-h-[132px]">
          <h3 className="flex items-center gap-2 text-2xl font-medium text-foreground">
            {Icon && <Icon aria-hidden className="size-5" />}
            {name}
          </h3>
          <div className="mt-2 h-5">
            {badge && (
              <span className={clsx("inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold", button[tone])}>
                {badge}
              </span>
            )}
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>
        </header>

        <div className="mt-6">
          <p className="flex items-baseline gap-1.5 text-foreground">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={currency}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="text-[32px] leading-none tracking-tight"
              >
                {formatPrice(priceIdr, currency)}
              </motion.span>
            </AnimatePresence>
            <span className="text-sm text-muted-foreground">/ project</span>
          </p>
          <p className="mt-2 text-xs text-muted-foreground">{priceNote}</p>
        </div>

        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
          target="_blank"
          rel="noopener noreferrer"
          className={clsx(
            "mt-4 rounded-full py-2.5 text-center text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
            button[tone],
          )}
        >
          {cta}
        </a>

        <ul className="mt-5 space-y-2.5 border-t border-foreground/10 pt-5 text-sm text-foreground/85">
          {features.map((feature) => (
            <li key={feature} className="flex gap-2.5">
              <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>{feature}</span>
            </li>
          ))}
          {excluded.map((feature) => (
            <li key={feature} className="flex gap-2.5 text-muted-foreground">
              <X aria-hidden className="mt-0.5 size-4 shrink-0" />
              <span>
                <span className="sr-only">Not included: </span>
                {feature}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}