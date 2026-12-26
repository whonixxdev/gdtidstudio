"use client"

import * as React from "react"
import ThemeMain from "../buttons/ThemeMain"
import Link from "next/link";

type NavLink = { label: string; href: string }

interface NavbarsProps {
  navRef: React.RefObject<HTMLElement | null>
  brand: string
  navLinks: NavLink[]
  navCta?: NavLink
  themeToggle: boolean
  mode: "light" | "dark"
  setMode: React.Dispatch<React.SetStateAction<"light" | "dark">>
}

export default function Navbars({ navRef, brand, navLinks, navCta, themeToggle, mode, setMode }: NavbarsProps) {
  return (
    <nav ref={navRef as React.RefObject<HTMLElement>} className="sh-nav" aria-label="Primary">
      <Link className="sh-brand" href="/">
        {brand}
      </Link>
      <ul className="sh-links">
        {navLinks.map((l, i) => (
          <li key={i}>
            <a className="sh-link" href={l.href}>
              {l.label}
            </a>
          </li>
        ))}
        {themeToggle && (
          <li className="sh-keep">
            <ThemeMain mode={mode} setMode={setMode} />
          </li>
        )}
        {navCta && navCta.label && (
          <li className="sh-keep">
            <a className="sh-navcta" href={navCta.href}>
              {navCta.label}
            </a>
          </li>
        )}
      </ul>
    </nav>
  )
}