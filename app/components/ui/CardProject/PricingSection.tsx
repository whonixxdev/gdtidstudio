"use client";

import { useRef, useState } from "react";
import { Instrument_Serif } from "next/font/google";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { clsx } from "clsx";
import CardEssential from "../CardItems/CardEssential";
import CardSignature from "../CardItems/CardSignature";
import CardPrestige from "../CardItems/CardPrestige";
import type { Currency } from "../CardItems/PricingCard";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400" });

const currencies: Currency[] = ["USD", "IDR"];

const cards = [CardEssential, CardSignature, CardPrestige];

const arrows = [
  { label: "Previous package", direction: -1, Icon: ChevronLeft, position: "left-2" },
  { label: "Next package", direction: 1, Icon: ChevronRight, position: "right-2" },
];

export default function PricingSection() {
  const [currency, setCurrency] = useState<Currency>("USD");
  const trackRef = useRef<HTMLDivElement>(null);

  const slide = (direction: number) => {
    const track = trackRef.current;
    const card = track?.firstElementChild;
    if (!track || !card) return;
    track.scrollBy({ left: direction * (card.clientWidth + 16), behavior: "smooth" });
  };

  return (
    <section id="pricing" className="bg-background px-4 py-20 text-foreground transition-colors duration-500 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className={clsx(serif.className, "text-5xl leading-none md:text-7xl")}>
            Crafted to elevate your presence
          </h2>
          <p className="mt-5 text-base text-muted-foreground md:text-lg">
            Choose the website package that suits your ambition
          </p>

          <div role="group" aria-label="Currency" className="mt-10 inline-flex rounded-full border border-foreground/15 p-0.5">
            {currencies.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={currency === item}
                onClick={() => setCurrency(item)}
                className="relative cursor-pointer rounded-full px-5 py-1.5 text-sm focus-visible:outline-2 focus-visible:outline-foreground"
              >
                {currency === item && (
                  <motion.span layoutId="currency-pill" className="absolute inset-0 rounded-full bg-foreground/10" />
                )}
                <span className="relative">{item}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="relative mt-8">
          <div
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] lg:grid lg:grid-cols-3 lg:overflow-visible"
          >
            {cards.map((Card, index) => (
              <div key={index} className="w-[85%] shrink-0 snap-center sm:w-[60%] md:w-[46%] lg:w-auto">
                <Card currency={currency} />
              </div>
            ))}
          </div>

          {arrows.map(({ label, direction, Icon, position }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              onClick={() => slide(direction)}
              className={clsx(
                "absolute top-80 grid size-12 place-items-center rounded-full border border-foreground/15 bg-background/80 backdrop-blur lg:hidden",
                position,
              )}
            >
              <Icon aria-hidden className="size-5" />
            </button>
          ))}
        </div>

        <p className="mt-5 text-center text-xs text-muted-foreground">
          USD amounts are estimates. Final quotation depends on project scope.
        </p>
      </div>
    </section>
  );
}