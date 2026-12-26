"use client";

import * as React from "react";
import MagneticWrapper from "../../animations/MagneticWrapper";

export const Arrow = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M2 7h10M8 3l4 4-4 4"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function ButtonStart({
  cta,
}: {
  cta?: { label: string; href: string };
}) {
  return cta && cta.label ? (
    <MagneticWrapper>
      <a className="sh-btn" href={cta.href}>
        {cta.label}
        <Arrow />
      </a>
    </MagneticWrapper>
  ) : null;
}
