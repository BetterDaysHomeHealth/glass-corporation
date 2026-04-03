import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Glass Walls & Herculite Doors",
  description:
    "Interior all-glass wall systems and frameless herculite door installation in Virginia and North Carolina. Corporate, healthcare, hospitality, and office fit-outs.",
};

const specs = [
  "3/4\" and 1\" tempered glass panels and doors",
  "Frameless pivot and swing door hardware",
  "Balanced door and overhead concealed closers",
  "Patch fittings, clamps, and spider fittings",
  "Full-height glass partition wall systems",
  "Demountable glass wall systems",
  "Privacy film and switchable glass integration",
  "Fire-rated glass assemblies (where required by code)",
];

export default function GlassWalls() {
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
            Services / Glass Walls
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
            Glass Walls &
            <br />
            <span className="gradient-text">Herculite Doors</span>
          </h1>
          <p style={{ color: "var(--muted-2)", fontSize: "1.05rem", maxWidth: 560, lineHeight: 1.7, marginBottom: 36 }}>
            Interior all-glass partitions and frameless heavy-glass door systems. A clean, modern aesthetic for corporate lobbies, healthcare corridors, office fit-outs, and hospitality interiors.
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
                What Is Herculite Glass?
              </h2>
              <p style={{ color: "var(--muted-2)", lineHeight: 1.8, marginBottom: 16, fontSize: "0.95rem" }}>
                Herculite refers to all-glass door and partition systems that use thick tempered or laminated glass — typically 3/4&quot; or 1&quot; — without traditional aluminum frames at the door face. The hardware (pivots, pulls, closers, and patch fittings) attaches directly to the glass, creating a clean, frameless appearance.
              </p>
              <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "0.9rem" }}>
                These systems are common in corporate headquarters, hotel lobbies, healthcare reception areas, and anywhere the design intent calls for a premium, open-looking interior. We install single-panel herculite doors, paired doors, and full-wall glass partition systems with integrated glass doors.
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
            Common Applications
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
            {[
              { name: "Corporate Lobbies", desc: "Full-height glass walls and frameless entry doors create an open, modern first impression for office buildings and headquarters." },
              { name: "Office Fit-Outs", desc: "Glass partition walls with integrated doors separate open office space from conference rooms and private offices without blocking light." },
              { name: "Healthcare", desc: "Clean, easy-to-sanitize glass corridor walls and reception areas for medical and dental offices, clinics, and hospitals." },
              { name: "Hospitality", desc: "Hotel lobby glass walls, restaurant dividers, and spa entry systems requiring high-quality frameless glass details." },
              { name: "Conference Rooms", desc: "Floor-to-ceiling glass walls with sliding or pivot doors for modern meeting room enclosures in open-plan environments." },
              { name: "Retail Interiors", desc: "Glass feature walls, fitting room entries, and display partitions for retail environments demanding a premium look." },
            ].map((a) => (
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
            Planning a Glass Wall Installation?
          </h2>
          <p style={{ color: "var(--muted-2)", maxWidth: 440, margin: "0 auto 32px", lineHeight: 1.7 }}>
            Share your floor plan or design intent — we&apos;ll help you select the right system and hardware and provide a detailed quote.
          </p>
          <Link href="/contact" className="btn-primary">Request a Quote <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
