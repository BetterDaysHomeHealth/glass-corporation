import Link from "next/link";
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react";

const serviceLinks = [
  { label: "Storefronts",       href: "/services/storefronts" },
  { label: "Curtain Walls",     href: "/services/curtain-walls" },
  { label: "Glass Walls",       href: "/services/glass-walls" },
  { label: "Wall Mirrors",      href: "/services/mirrors" },
];

const companyLinks = [
  { label: "About Us",  href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact",   href: "/contact" },
  { label: "Get a Quote", href: "/contact" },
];

const coverage = [
  "Hampton Roads, VA",
  "Richmond, VA",
  "Charlottesville, VA",
  "Roanoke, VA",
  "Virginia Beach, VA",
  "Chesapeake, VA",
  "Raleigh-Durham, NC",
  "Charlotte, NC",
  "Greensboro, NC",
];

export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--surface)",
        borderTop: "1px solid var(--border-2)",
      }}
    >
      {/* CTA Band */}
      <div
        style={{
          background: "linear-gradient(135deg, rgba(56,189,248,0.08), rgba(14,165,233,0.04))",
          borderBottom: "1px solid rgba(56,189,248,0.1)",
          padding: "56px 0",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 24,
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: "var(--font-barlow)",
                fontWeight: 800,
                fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
                color: "#fff",
                textTransform: "uppercase",
                letterSpacing: "0.02em",
                marginBottom: 8,
              }}
            >
              Ready to start your project?
            </h2>
            <p style={{ color: "var(--muted-2)", fontSize: "0.95rem" }}>
              Contact our team for a detailed quote — we typically respond within one business day.
            </p>
          </div>
          <Link href="/contact" className="btn-primary">
            Request a Quote <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      {/* Main footer content */}
      <div className="container" style={{ padding: "72px 24px 48px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 48,
            marginBottom: 64,
          }}
        >
          {/* Brand */}
          <div style={{ gridColumn: "span 1" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  background: "linear-gradient(135deg, #38BDF8, #0EA5E9)",
                  borderRadius: 7,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--font-barlow)",
                  fontWeight: 800,
                  fontSize: "1rem",
                  color: "#07091A",
                }}
              >
                GC
              </div>
              <span
                style={{
                  fontFamily: "var(--font-barlow)",
                  fontWeight: 800,
                  fontSize: "1rem",
                  color: "#fff",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}
              >
                Glass Corporation
              </span>
            </div>
            <p style={{ color: "var(--muted)", fontSize: "0.875rem", lineHeight: 1.7, marginBottom: 20 }}>
              Commercial glass contractor serving Virginia and North Carolina since 1964. Storefronts, curtain walls, glass walls, and mirrors.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <a
                href="tel:7576254464"
                style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--muted-2)", fontSize: "0.875rem", transition: "color 0.2s" }}
              >
                <Phone size={14} color="var(--accent)" />
                (757) 625-4464
              </a>
              <a
                href="mailto:info@glasscorporation.com"
                style={{ display: "flex", alignItems: "center", gap: 10, color: "var(--muted-2)", fontSize: "0.875rem" }}
              >
                <Mail size={14} color="var(--accent)" />
                info@glasscorporation.com
              </a>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10, color: "var(--muted-2)", fontSize: "0.875rem" }}>
                <MapPin size={14} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
                601 E. 20th Street<br />Norfolk, VA 23504
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4
              style={{
                fontFamily: "var(--font-barlow)",
                fontWeight: 700,
                fontSize: "0.75rem",
                color: "var(--accent)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 20,
              }}
            >
              Services
            </h4>
            <ul style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    style={{ color: "var(--muted-2)", fontSize: "0.875rem", transition: "color 0.2s" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4
              style={{
                fontFamily: "var(--font-barlow)",
                fontWeight: 700,
                fontSize: "0.75rem",
                color: "var(--accent)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 20,
              }}
            >
              Company
            </h4>
            <ul style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    style={{ color: "var(--muted-2)", fontSize: "0.875rem", transition: "color 0.2s" }}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Coverage */}
          <div>
            <h4
              style={{
                fontFamily: "var(--font-barlow)",
                fontWeight: 700,
                fontSize: "0.75rem",
                color: "var(--accent)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 20,
              }}
            >
              Service Area
            </h4>
            <ul style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {coverage.map((city) => (
                <li key={city} style={{ color: "var(--muted)", fontSize: "0.8rem" }}>
                  {city}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="glow-line" style={{ marginBottom: 28 }} />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <p style={{ color: "var(--muted)", fontSize: "0.8rem" }}>
            © {new Date().getFullYear()} Glass Corporation. All rights reserved. Licensed & Insured.
          </p>
          <p style={{ color: "var(--muted)", fontSize: "0.8rem" }}>
            Norfolk, VA · Serving VA & NC since 1964
          </p>
        </div>
      </div>
    </footer>
  );
}
