import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Commercial Storefronts",
  description:
    "Commercial glass storefront installation in Virginia and North Carolina. Aluminum-framed entry systems, thermally broken frames, ADA hardware. Norfolk, VA contractor.",
};

const specs = [
  "Thermally broken and non-thermally broken aluminum framing",
  "Single, double, and automatic entry door configurations",
  "ADA-compliant hardware packages (push/pull, panic, closers)",
  "Glass options: clear, tinted, low-e, reflective, laminated",
  "Manufacturers: Kawneer, Oldcastle, YKK AP, US Aluminum",
  "Full shop drawing and submittal package",
  "Transoms, sidelites, and borrowed light assemblies",
  "Thermal and wind load engineering coordination",
];

const applications = [
  { name: "Office Buildings", desc: "Entry systems that match your building's aesthetic and security requirements." },
  { name: "Retail Centers", desc: "High-traffic, impact-rated storefronts designed for commercial leasing environments." },
  { name: "Medical Facilities", desc: "Cleanable, ADA-compliant entry systems appropriate for healthcare environments." },
  { name: "Schools & Universities", desc: "Impact-resistant, vandal-resistant storefront systems for institutional facilities." },
  { name: "Government Buildings", desc: "GSA-compliant and blast-resistant systems where required by spec." },
  { name: "Mixed-Use Development", desc: "Ground-floor retail glazing systems coordinated with upper-floor curtain wall or window systems." },
];

export default function Storefronts() {
  return (
    <>
      <section
        style={{
          paddingTop: 140,
          paddingBottom: 80,
          background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(56,189,248,0.07), transparent), var(--bg)",
          borderBottom: "1px solid var(--border-2)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div className="grid-pattern" style={{ position: "absolute", inset: 0, opacity: 0.6 }} />
        <div className="container" style={{ position: "relative" }}>
          <p style={{ fontSize: "0.75rem", letterSpacing: "0.12em", color: "var(--accent)", textTransform: "uppercase", fontWeight: 600, marginBottom: 12 }}>
            Services / Storefronts
          </p>
          <h1
            style={{
              fontFamily: "var(--font-barlow)",
              fontWeight: 800,
              fontSize: "clamp(2.4rem, 5vw, 4rem)",
              textTransform: "uppercase",
              color: "#fff",
              lineHeight: 1.05,
              maxWidth: 640,
              marginBottom: 24,
            }}
          >
            Commercial
            <br />
            <span className="gradient-text">Storefront Glass</span>
          </h1>
          <p style={{ color: "var(--muted-2)", fontSize: "1.05rem", maxWidth: 560, lineHeight: 1.7, marginBottom: 36 }}>
            Aluminum-framed glass entry and storefront systems installed by our own glazing crews. From single doors to full-bay retail facades — we handle submittals through punch-list.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Link href="/contact" className="btn-primary">Get a Quote <ArrowRight size={16} /></Link>
            <a href="tel:7576254464" className="btn-outline"><Phone size={14} /> (757) 625-4464</a>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--surface)", borderBottom: "1px solid var(--border-2)" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 }}>
            <div>
              <h2 style={{ fontFamily: "var(--font-barlow)", fontWeight: 800, fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)", textTransform: "uppercase", color: "#fff", marginBottom: 20 }}>
                What We Deliver
              </h2>
              <p style={{ color: "var(--muted-2)", lineHeight: 1.8, marginBottom: 16, fontSize: "0.95rem" }}>
                Commercial storefronts require more than just glass and aluminum. They have to meet energy codes, ADA requirements, wind load specs, and the GC&apos;s schedule — all at the same time. We&apos;ve been navigating those constraints since 1964.
              </p>
              <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "0.9rem" }}>
                We work from architect-issued drawings, coordinate shop drawings with the design team, and field-measure prior to fabrication to eliminate surprises. Our submittals are complete on the first pass. Our crews show up on the day they&apos;re scheduled.
              </p>
            </div>
            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border-2)", borderRadius: 12, padding: "28px" }}>
              <h3 style={{ fontFamily: "var(--font-barlow)", fontWeight: 700, fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 20 }}>
                Capabilities & Specifications
              </h3>
              <ul style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {specs.map((s) => (
                  <li key={s} style={{ display: "flex", gap: 10, color: "var(--muted-2)", fontSize: "0.875rem", lineHeight: 1.5 }}>
                    <CheckCircle size={14} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 style={{ fontFamily: "var(--font-barlow)", fontWeight: 800, fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)", textTransform: "uppercase", color: "#fff", marginBottom: 40, textAlign: "center" }}>
            Applications
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {applications.map((a) => (
              <div key={a.name} className="glass-card" style={{ padding: "24px" }}>
                <h3 style={{ fontFamily: "var(--font-barlow)", fontWeight: 700, fontSize: "1rem", textTransform: "uppercase", color: "#fff", letterSpacing: "0.04em", marginBottom: 8 }}>
                  {a.name}
                </h3>
                <p style={{ color: "var(--muted)", fontSize: "0.875rem", lineHeight: 1.6 }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ background: "var(--surface)", borderTop: "1px solid var(--border-2)" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-barlow)", fontWeight: 800, fontSize: "clamp(1.8rem, 3vw, 2.6rem)", textTransform: "uppercase", color: "#fff", marginBottom: 16 }}>
            Ready to Get a Storefront Quote?
          </h2>
          <p style={{ color: "var(--muted-2)", maxWidth: 440, margin: "0 auto 32px", lineHeight: 1.7 }}>
            Send us your plans and spec. We&apos;ll review the glazing scope and send back a detailed budget with lead time and schedule.
          </p>
          <Link href="/contact" className="btn-primary">Request a Quote <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
