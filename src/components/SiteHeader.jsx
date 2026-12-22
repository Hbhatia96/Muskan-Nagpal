"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IMG, SITE } from "@/lib/site";

const NAV = [
  { id: "home", label: "HOME", href: "/" },
  { id: "about", label: "ABOUT", href: "/about" },
  { id: "what", label: "WHAT I DO", href: "/#what" },
  { id: "institute", label: "INSTITUTE", href: "/#institute" },
  { id: "gallery", label: "GALLERY", href: "/#gallery" },
  { id: "achievements", label: "ACHIEVEMENTS", href: "/achievements" },
  { id: "contact", label: "CONTACT", href: "/#contact" },
];

const SECTIONS = ["home", "what", "institute", "gallery", "contact"];

export default function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState("home");
  const lockUntil = useRef(0);
  const active = onHome ? section : pathname.slice(1);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!onHome) return undefined;
    const hash = window.location.hash.slice(1);
    if (SECTIONS.includes(hash)) {
      lockUntil.current = Date.now() + 1100;
      setSection(hash);
    } else {
      setSection("home");
    }

    const nodes = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockUntil.current) return;
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setSection(visible[0].target.id);
      },
      { rootMargin: "-18% 0px -55% 0px", threshold: [0.15, 0.35, 0.6] }
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [onHome]);

  function go(event, item) {
    setMenuOpen(false);
    if (!onHome || !SECTIONS.includes(item.id)) return;

    event.preventDefault();
    lockUntil.current = Date.now() + 1100;
    setSection(item.id);
    if (item.id === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.history.replaceState(null, "", "/");
    } else {
      document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `/#${item.id}`);
    }
  }

  return (
    <header className={scrolled ? "mn-header is-scrolled" : "mn-header"}>
      <Link className="mn-logo" href="/" onClick={(event) => go(event, NAV[0])} aria-label={`${SITE.name}, home`}>
        <Image src={`${IMG}/logo.png`} width={1314} height={487} loading="eager" alt="" />
      </Link>

      <nav className={menuOpen ? "mn-nav is-open" : "mn-nav"} aria-label="Primary">
        {NAV.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            aria-current={active === item.id ? "page" : undefined}
            onClick={(event) => go(event, item)}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="mn-socials">
        <a
          className="mn-social"
          href={SITE.instagram}
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram @muskannagpal15"
        >
          <img src={`${IMG}/icon-instagram-header.svg`} width={12.1875} height={12.1875} fetchPriority="low" alt="" />
        </a>
        <button className="mn-social" type="button" aria-label="YouTube">
          <img src={`${IMG}/icon-youtube.svg`} width={13.4375} height={9.6875} fetchPriority="low" alt="" />
        </button>
        <button
          className="mn-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
