import { Sparkles } from "lucide-react";
import PricingCard, { type CardItemProps } from "./PricingCard";

export default function CardSignature({ currency }: CardItemProps) {
  return (
    <PricingCard
      currency={currency}
      tone="rose"
      name="Signature"
      icon={Sparkles}
      badge="Most Popular"
      description="A complete website shaped around your requests, with a calm and simple dashboard."
      priceIdr={6_000_000}
      priceNote="Starting price, tailored to your scope"
      cta="Choose Signature"
      features={[
        "Everything in Essential",
        "Multi-page website, up to 7 pages",
        "Bespoke design and features on request",
        "Minimalist dashboard for content updates",
        "Gallery, portfolio, or product catalogue",
        "Contact form, WhatsApp, and maps integration",
        "Visitor analytics setup",
        "Refined motion and interactions",
        "2 rounds of design revisions",
      ]}
      excluded={["Advanced management dashboard"]}
    />
  );
}
