
"use client";

import { useEffect, useState } from "react";
import styles from "./Footer.module.css";

// WhatsApp Number
const WHATSAPP_NUMBER = "8801633120241";

// Website Last Updated Date
const LAST_UPDATED = "2026-12-05";

const links = [
  { label: "হোম", href: "#home" },
  { label: "বইয়ের সংগ্রহ", href: "#books" },
  { label: "আর্টিকেল", href: "#articles" },
];

export default function Footer() {
  const [open, setOpen] = useState(false);
  const [year, setYear] = useState("2026");

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "আসসালামু আলাইকুম, আমি Famous Choice থেকে জানতে চাই।"
  )}`;

  const updated = new Date(LAST_UPDATED + "T00:00:00Z").toLocaleDateString(
    "bn-BD",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }
  );

  return (
    <>
      <footer className={styles.footer}>
        <div className={styles.top}>
          <button
            className={`${styles.burger} ${open ? styles.active : ""}`}
            onClick={() => setOpen(!open)}
            aria-label="মেনু"
            aria-expanded={open}
          >
            <span />
            <span />
            <span />
          </button>

          <h3 className={styles.brand}>
            Famous <span>Choice</span>
          </h3>

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.waBtn}
          >
            WhatsApp
          </a>
        </div>

        {open && (
          <nav className={styles.menu}>
            {links.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}

            <a href={waLink} target="_blank" rel="noopener noreferrer">
              হোয়াটসঅ্যাপে যোগাযোগ
            </a>
          </nav>
        )}

        <p className={styles.address}>
          📍 Alipur, Nangalkot, Comilla
        </p>

        <p className={styles.update}>
          সর্বশেষ আপডেট: {updated}
        </p>

        <p className={styles.copy}>
          © {year} Famous Choice
        </p>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.float}
        aria-label="WhatsApp এ মেসেজ করুন"
      >
        <svg viewBox="0 0 32 32" width="30" height="30" fill="#fff">
          <path d="M16 3C9.4 3 4 8.4 4 15c0 2.3.7 4.5 1.8 6.3L4 29l7.9-1.8c1.7.9 3.6 1.4 5.6 1.4 6.6 0 12-5.4 12-12S22.6 3 16 3zm0 22c-1.8 0-3.5-.5-5-1.4l-.4-.2-4.1.9.9-4-.3-.4C6.2 18.5 5.6 16.8 5.6 15 5.6 9.3 10.3 4.6 16 4.6S26.4 9.3 26.4 15 21.7 25 16 25z" />
        </svg>
      </a>
    </>
  );
}
