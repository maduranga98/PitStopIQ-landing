"use client";

import { useLanguage } from "@/lib/language-context";
import { WHATSAPP_NUMBER } from "@/lib/translations";

const condensed = "'Barlow Condensed',sans-serif";

const colTitleStyle = {
  fontFamily: condensed,
  fontWeight: 700,
  fontSize: 13,
  color: "#fff",
  letterSpacing: ".1em",
  textTransform: "uppercase" as const,
  marginBottom: 20,
};

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer style={{ background: "var(--navy-deep)", padding: "72px 24px 32px", borderTop: "1px solid var(--line)" }}>
      <div style={{ maxWidth: 1280, margin: "0 auto" }}>
        <div className="footer-grid" style={{ marginBottom: 56 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", marginBottom: 14 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo.png"
                alt="PitstopIQ"
                style={{ height: 48, width: "auto", display: "block" }}
              />
            </div>
            <p
              className="lb"
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: ".18em",
                textTransform: "uppercase",
                color: "var(--orange)",
                marginBottom: 16,
              }}
            >
              {t.footTagline}
            </p>
            <p className="lb" style={{ color: "var(--subtle)", fontSize: 13, lineHeight: 1.75, marginBottom: 20, maxWidth: 260 }}>
              {t.footDesc}
            </p>
            <p className="lb" style={{ color: "var(--faint)", fontSize: 12, lineHeight: 1.6, whiteSpace: "pre-line" }}>
              {t.footCopy}
            </p>
          </div>

          <div>
            <div className="lb" style={colTitleStyle}>
              {t.footProduct}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <a href="#features" className="lb footer-link">
                {t.navFeatures}
              </a>
              <a href="#how-it-works" className="lb footer-link">
                {t.navHiw}
              </a>
              <a href="#pricing" className="lb footer-link">
                {t.navPricing}
              </a>
            </div>
          </div>

          <div>
            <div className="lb" style={colTitleStyle}>
              {t.footSupport}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-link"
              >
                +94 XX XXX XXXX
              </a>
              <a href="mailto:hello@pitstopiq.com" className="footer-link">
                hello@pitstopiq.com
              </a>
            </div>
          </div>

          <div>
            <div className="lb" style={colTitleStyle}>
              {t.footLegal}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <a href="#" className="lb footer-link">
                {t.footPrivacy}
              </a>
              <a href="#" className="lb footer-link">
                {t.footTerms}
              </a>
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid var(--line)", paddingTop: 24, textAlign: "center" }}>
          <p className="lb" style={{ color: "var(--faint)", fontSize: 12, letterSpacing: ".06em" }}>
            {t.footBuilt}
          </p>
        </div>
      </div>
    </footer>
  );
}
