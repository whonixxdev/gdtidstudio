import PricingCard, { type CardItemProps } from "./PricingCard";

export default function CardEssential({ currency }: CardItemProps) {
  return (
    <PricingCard
      currency={currency}
      tone="plain"
      name="Essential"
      description="A refined landing page that introduces your brand with clarity and confidence."
      priceIdr={4_000_000}
      priceNote="One-time investment"
      cta="Begin with Essential"
      features={[
        "Fully designed, responsive landing page",
        "Custom domain name",
        "Reliable web hosting",
        "Search engine optimization (SEO) setup",
        "Launch promotion support",
        "1 month of complimentary maintenance",
      ]}
      excluded={["Multi-page website", "Admin dashboard", "Custom feature requests"]}
    />
  );
}
