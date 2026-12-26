import { Crown } from "lucide-react";
import PricingCard, { type CardItemProps } from "./PricingCard";

export default function CardPrestige({ currency }: CardItemProps) {
  return (
    <PricingCard
      currency={currency}
      tone="platinum"
      name="Prestige"
      icon={Crown}
      badge="The Complete Experience"
      description="Our finest offering: a full management dashboard with guidance for every step."
      priceIdr={10_000_000}
      priceNote="One-time investment"
      cta="Elevate with Prestige"
      features={[
        "Everything in Signature",
        "Full-featured management dashboard",
        "Secure login with user roles",
        "Manage pages, products, media, and enquiries",
        "In-depth reports and performance insights",
        "Written website guide and walkthrough session",
        "Advanced SEO and promotion strategy",
        "Premium hosting and domain setup",
        "4 rounds of design revisions",
        "Priority support",
      ]}
    />
  );
}
