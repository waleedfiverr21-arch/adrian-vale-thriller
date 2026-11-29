"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BookIcon, Mark } from "./icons";

const navigation = [
  ["The novels", "/novels/"],
  ["The author", "/author/"],
  ["The case file", "/case-file/"],
  ["Dispatches", "/dispatches/"],
];
export function Logo() {
  return (
    <Link href="/" className="brand" aria-label="Adrian Vale home">
      <span className="brand-symbol">
        A<span>/</span>V
      </span>
      <span className="brand-type">
        ADRIAN VALE<small>THRILLER FICTION</small>
      </span>
    </Link>
  );
}
function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, []);
  return (
    <header className="site-header">
      <div className="header-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              aria-current={
                pathname.startsWith(href.slice(0, -1)) ? "page" : undefined
              }
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link href="/novels/" className="header-read">
          FIND YOUR NEXT THRILLER <BookIcon />
        </Link>
        <button
          type="button"
          className={`menu-toggle ${open ? "open" : ""}`}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          {navigation.map(([label, href]) => (
            <Link href={href} key={href} onClick={() => setOpen(false)}>
              {label}
              <span aria-hidden="true">+</span>
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-intro">
          <p className="eyebrow">ONE MORE PAGE. ONE MORE QUESTION.</p>
          <Link href="/dispatches/" className="text-link">
            Get the next dispatch
          </Link>
        </div>
        <Link href="/" className="footer-name" aria-label="Adrian Vale home">
          ADRIAN VALE<span>.</span>
        </Link>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Adrian Vale</span>
          <nav aria-label="Footer navigation">
            <Link href="/novels/">Novels</Link>
            <Link href="/contact/">Contact</Link>
            <Link href="/privacy/">Privacy</Link>
          </nav>
          <span>DESIGNED BY CHAPTERFORM</span>
        </div>
        <p className="concept-note">
          A Chapterform portfolio concept. Adrian Vale, all six novels and the
          interactive case are fictional. No real incidents or endorsements are
          represented.
        </p>
      </div>
    </footer>
  );
}
function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    )
      return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-visible", "true");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => {
      el.setAttribute("data-ready", "true");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  if (pathname.startsWith("/read/")) return <main id="main">{children}</main>;
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <Reveal />
    </>
  );
}
export function DossierCallout() {
  return (
    <section className="dossier-callout reveal">
      <div>
        <p className="eyebrow">AN INTERACTIVE SHORT MYSTERY</p>
        <h2>
          THREE ACCOUNTS.
          <br />
          <span>ONE DOESN’T FIT.</span>
        </h2>
        <p>
          The lights failed for six minutes. Three witnesses remember it
          differently. Inspect the evidence and find the contradiction.
        </p>
        <Link href="/case-file/" className="button signal-button">
          OPEN THE CASE FILE <Mark />
        </Link>
      </div>
      <div className="case-teaser" aria-hidden="true">
        <div className="case-paper">
          <span>STATION INCIDENT LOG</span>
          <strong>21:10</strong>
          <p>MAINS SUPPLY LOST</p>
          <div className="redaction" />
          <div className="redaction short" />
          <b>THE MISSING MINUTE</b>
          <span className="case-stamp">REVIEW THE EVIDENCE</span>
        </div>
        <Mark className="case-crosshair" />
      </div>
    </section>
  );
}
