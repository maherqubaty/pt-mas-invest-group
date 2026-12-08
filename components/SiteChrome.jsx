
"use client";

import { useState } from "react";
import { useSiteLanguage } from "./LanguageProvider";
import { ArrowUp, Menu, MessageCircle, X } from "lucide-react";

const BASE_PATH = "/pt-mas-invest-group";

function sitePath(path) {
  if (!path || !path.startsWith("/")) return path;

  if (path === BASE_PATH || path.startsWith(`${BASE_PATH}/`)) {
    return path;
  }

  return `${BASE_PATH}${path}`;
}

const links = {
  en: [
    ["Home", "/"],
    ["About us", "/about"],
    ["Products", "/products"],
    ["Gallery", "/gallery"],
    ["Blog", "/blog"],
    ["Contact us", "/contact"]
  ],
  ar: [
    ["الرئيسية", "/"],
    ["من نحن", "/about"],
    ["منتجاتنا", "/products"],
    ["المعرض", "/gallery"],
    ["المدونة", "/blog"],
    ["اتصل بنا", "/contact"]
  ]
};

const PHONE = "6281227921020";

// First address - New address
const ADDRESS =
  "PT MAS INVEST GROUP, Jl. Kudus - Cengkalsewu, Pengingwangi, Kasiyan, Kec. Sukolilo, Kabupaten Pati, Jawa Tengah 59172, Indonesia";

// Second address - Current address
const SECOND_ADDRESS =
  "PT MAS INVEST GROUP, Jalan Raya Juwana Pati, RT.1/RW.1, Ds. Gadingrejo, Juwana (Depan gapura gempol), KAB. PATI, JUWANA, JAWA TENGAH, ID, 59185";

const message = encodeURIComponent(
  "Hello PT MAS INVEST GROUP, I would like to request product information and a quotation."
);

const WA = `https://wa.me/${PHONE}?text=${message}`;

const LOGO = sitePath("/company-logo.webp");

export function ExportTicker({ lang = "en" }) {
  const text =
    lang === "ar"
      ? "نستقبل استفسارات التصدير ✦ الشرق الأوسط ✦ أوروبا ✦ آسيا ✦ الولايات المتحدة ✦ حاويات كاملة 20 و40 قدمًا"
      : "WE ACCEPT EXPORT INQUIRIES  ✦  MIDDLE EAST  ✦  EUROPE  ✦  ASIA  ✦  UNITED STATES  ✦  FULL 20FT & 40FT CONTAINERS";

  return (
    <div className="export-ticker" aria-label="Export inquiries">
      <div className="export-ticker-track">
        {[0, 1, 2, 3].map((n) => (
          <span key={n}>{text}</span>
        ))}
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { lang, setLang } = useSiteLanguage();

  const navLinks = links[lang] || links.en;

  return (
    <>
      <header className="header">
        <a
          className="brand"
          href={sitePath("/")}
          aria-label="PT MAS INVEST GROUP home"
        >
          <img
            src={LOGO}
            alt="PT MAS INVEST GROUP logo"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />

          <span>
            <b>PT MAS INVEST GROUP</b>
            <small>NATURAL COCONUT SHELL CHARCOAL</small>
          </span>
        </a>

        <nav className={open ? "nav open" : "nav"}>
          {navLinks.map(([label, href]) => (
            <a
              key={href}
              href={sitePath(href)}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div className="language" aria-label="Choose language">
            {["en", "ar"].map((x) => (
              <button
                type="button"
                key={x}
                className={lang === x ? "active" : ""}
                onClick={() => setLang(x)}
              >
                {x.toUpperCase()}
              </button>
            ))}
          </div>

          <a
            className="header-cta"
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle size={16} />
            <span>
              {lang === "ar" ? "تواصل معنا" : "Contact us"}
            </span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <ExportTicker lang={lang} />
    </>
  );
}

export function SiteFooter() {
  const { lang } = useSiteLanguage();
  const navLinks = links[lang] || links.en;

  return (
    <footer className="footer footer-expanded">
      <div className="footer-company">
        <a className="brand footer-brand" href={sitePath("/")}>
          <img
            src={LOGO}
            alt="PT MAS INVEST GROUP logo"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />

          <span>
            <b>PT MAS INVEST GROUP</b>
            <small>Natural Coconut Shell Charcoal</small>
          </span>
        </a>

        <p>
          {lang === "ar"
            ? "قوالب فحم جوز الهند الطبيعي للشيشة والشواء. تواصلوا معنا لمعرفة المواصفات واستفسارات التصدير."
            : "Natural coconut shell charcoal briquettes for shisha and BBQ markets. Contact our team for product specifications and export inquiries."}
        </p>
      </div>

      <div className="footer-links">
        <b>{lang === "ar" ? "تصفح" : "Explore"}</b>

        {navLinks.map(([label, href]) => (
          <a key={href} href={sitePath(href)}>
            {label}
          </a>
        ))}
      </div>

      <div className="footer-contact">
        <b>{lang === "ar" ? "التواصل" : "Contact"}</b>

        <span>+62 812-2792-1020</span>

        <a href="mailto:info@ptmasinvestgroup.com">
          info@ptmasinvestgroup.com
        </a>

        <b>{lang === "ar" ? "العنوان الأول" : "Primary Address"}</b>

        <span>{ADDRESS}</span>

        <b>{lang === "ar" ? "العنوان الثاني" : "Secondary Address"}</b>

        <span>{SECOND_ADDRESS}</span>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} PT MAS INVEST GROUP. All rights reserved.
        </span>

        <a href="#top" className="back-top">
          <ArrowUp size={16} />
          TOP
        </a>
      </div>
    </footer>
  );
}

export function PageShell({ children }) {
  const { lang } = useSiteLanguage();

  return (
    <main
      id="top"
      className={`site ${lang === "ar" ? "rtl" : ""}`}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <SiteHeader />

      {children}

      <SiteFooter />

      <a
        className="whatsapp-float"
        href={WA}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with PT MAS INVEST GROUP on WhatsApp"
      >
        <MessageCircle size={27} />
        <span>WhatsApp</span>
      </a>
    </main>
  );
}
