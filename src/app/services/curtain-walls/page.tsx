import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Curtain Wall Installation",
  description:
    "Commercial curtain wall glazing systems in Virginia and North Carolina. Stick-built and unitized systems, BIM coordination, structural silicone glazing. Norfolk, VA.",
};

const specs = [
  "Stick-built and unitized curtain wall systems",
  "Structural silicone glazing (SSG) assemblies",
  "Spandrel glass, metal panels, and vision glass",
  "Thermally broken aluminum framing (2\", 2.5\", 4\" systems)",
  "BIM coordination and clash detection services",
  "Design-assist engagement available",
  "LEED submittal and energy documentation",
  "High-performance glazing: low-e, triple silver, fritted",
];

const process = [
  { step: "01", title: "Design-Assist or Bid Review", desc: "We review the glazing specification and drawings early, identifying system options, potential value engineering opportunities, and constructability concerns before the budget is fixed." },
  { step: "02", title: "Shop Drawings & Submittals", desc: "Our detailing team produces complete shop drawings, product data submittals, and engineering calculations for architect and structural review." },
  { step: "03", title: "Fabrication & Procurement", desc: "Extrusion orders, glass orders, and hardware procurement are sequenced to meet your project schedule. We manage lead times from the start." },
  { step: "04", title: "Field Installation", desc: "Our own glaziers install the system in coordination with the GC's schedule. Anchor setting, frame installation, glazing, and sealant are all self-performed." },
  { step: "05", title: "Punch-list & Closeout", desc: "We complete field corrections, provide as-built drawings, and deliver manufacturer warranties and maintenance documentation for the owner's file." },
];

export default function CurtainWalls() {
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
            Services / Curtain Walls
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
            Curtain Wall
            <br />
            <span className="gradient-text">Glazing Systems</span>
          </h1>
          <p style={{ color: "var(--muted-2)", fontSize: "1.05rem", maxWidth: 560, lineHeight: 1.7, marginBottom: 36 }}>
            Full building envelope glazing for mid- and high-rise commercial construction. We&apos;ve been installing curtain wall systems for general contractors in Virginia and North Carolina since the 1970s.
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
                Our Approach
              </h2>
              <p style={{ color: "var(--muted-2)", lineHeight: 1.8, marginBottom: 16, fontSize: "0.95rem" }}>
                Curtain wall is a scope where mistakes are expensive. Field re-work on a 20-story building costs time and money that nobody has. We minimize those risks through early engagement, thorough detailing, and experienced field crews who&apos;ve seen the same installation challenges across dozens of buildings.
              </p>
              <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "0.9rem" }}>
                We have BIM coordination capability and can produce clash-detection models prior to anchor layout, which catches interface conflicts with structural steel, MEP, and concrete before they become field problems.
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
          <h2 style={{ fontFamily: "var(--font-barlow)", fontWeight: 800, fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)", textTransform: "uppercase", color: "#fff", marginBottom: 48, textAlign: "center" }}>
            Our Process
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 0, maxWidth: 800, margin: "0 auto" }}>
            {process.map((p, i) => (
              <div key={p.step} style={{ display: "flex", gap: 24, paddingBottom: i < process.length - 1 ? 32 : 0 }}>
                <div style={{ fontFamily: "var(--font-barlow)", fontWeight: 800, fontSize: "2rem", color: "rgba(56,189,248,0.2)", lineHeight: 1, flexShrink: 0, width: 48 }}>
                  {p.step}
                </div>
                <div style={{ paddingTop: 4, borderBottom: i < process.length - 1 ? "1px solid var(--border-2)" : "none", paddingBottom: i < process.length - 1 ? 32 : 0, flex: 1 }}>
                  <h3 style={{ fontFamily: "var(--font-barlow)", fontWeight: 700, fontSize: "1.05rem", textTransform: "uppercase", color: "#fff", letterSpacing: "0.04em", marginBottom: 8 }}>
                    {p.title}
                  </h3>
                  <p style={{ color: "var(--muted)", fontSize: "0.875rem", lineHeight: 1.7 }}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ background: "var(--surface)", borderTop: "1px solid var(--border-2)" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-barlow)", fontWeight: 800, fontSize: "clamp(1.8rem, 3vw, 2.6rem)", textTransform: "uppercase", color: "#fff", marginBottom: 16 }}>
            Have a Curtain Wall Project?
          </h2>
          <p style={{ color: "var(--muted-2)", maxWidth: 440, margin: "0 auto 32px", lineHeight: 1.7 }}>
            Send us the building drawings or scope description. We can have a preliminary budget back to you within a few business days.
          </p>
          <Link href="/contact" className="btn-primary">Request a Quote <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
