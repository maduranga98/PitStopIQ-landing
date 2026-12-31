"use client";

import { useLanguage } from "@/lib/language-context";
import { waLink } from "@/lib/translations";
import { WhatsAppIcon } from "./icons";

const condensed = "'Barlow Condensed',sans-serif";

export function CtaBanner() {
  const { t } = useLanguage();
  return (
    <section className="cta-section">
      <div className="fade-in-up" style={{ maxWidth: 720, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <h2
          className="lh"
          style={{ fontFamily: condensed, fontWeight: 800, fontSize: 52, lineHeight: 1, color: "var(--navy)", marginBottom: 20 }}
        >
          {t.ctaHeading}
        </h2>
        <p className="lb" style={{ color: "var(--navy)", fontSize: 18, marginBottom: 40 }}>
          {t.ctaSub}
        </p>
        <a
          href={waLink("Hi, I'm interested in PitstopIQ!")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-navy lb"
          style={{ fontSize: 18, padding: "18px 40px" }}
        >
          <WhatsAppIcon width={20} height={20} />
          {t.ctaBtn}
        </a>
        <p className="lb" style={{ color: "var(--navy)", fontSize: 13, marginTop: 20 }}>
          {t.ctaNote}
        </p>
      </div>
    </section>
  );
}
