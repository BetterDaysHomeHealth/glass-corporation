import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Commercial Mirror Installation",
  description:
    "Commercial mirror supply and installation in Virginia and North Carolina. Fitness centers, dance studios, hospitality, healthcare. Custom sizes and beveled edges.",
};

const specs = [
  "1/4\" and 3/16\" float mirror glass",
  "Low-distortion mirror for dance and athletic use",
  "Safety-backed mirror (ANSI Z97.1 compliant)",
  "Beveled edge, flat polish, and pencil edge finishing",
  "Frameless and framed installation options",
  "Adhesive, J-channel, and rosette mounting systems",
  "Custom shapes and sizes available",
  "Large-format runs up to full-wall coverage",
];

export default function Mirrors() {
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
            Services / Mirrors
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
            <span className="gradient-text">Mirror Installation</span>
          </h1>
          <p style={{ color: "var(--muted-2)", fontSize: "1.05rem", maxWidth: 560, lineHeight: 1.7, marginBottom: 36 }}>
            Mirror supply and installation for fitness centers, dance studios, hospitality, and medical facilities. Precise templating, correct backing, and clean seaming on large-format runs.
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
                Commercial Mirror Work
              </h2>
              <p style={{ color: "var(--muted-2)", lineHeight: 1.8, marginBottom: 16, fontSize: "0.95rem" }}>
                Large-format commercial mirror installation is more demanding than residential work. Walls are rarely perfectly plumb. Seams on wide runs need to be tight and level. Backing must support the weight correctly, and safety backing is required in most commercial applications.
              </p>
              <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "0.9rem" }}>
                We template on-site, cut to fit, and install with the correct adhesive or mechanical system for each application. For athletic and dance facilities, we specify low-distortion mirror that eliminates the slight waviness that causes visual fatigue.
              </p>
            </div>
            <div style={{ background: "var(--surface-2)", border: "1px solid var(--border-2)", borderRadius: 12, padding: "28px" }}>
              <h3 style={{ fontFamily: "var(--font-barlow)", fontWeight: 700, fontSize: "0.75rem", color: "var(--accent)", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: 20 }}>
                Product & Installation Options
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
            {[
              { name: "Fitness Centers", desc: "Full-wall mirror runs using safety-backed float or low-distortion mirror, installed at the correct height for equipment clearance." },
              { name: "Dance Studios", desc: "Low-distortion mirror specified to minimize visual fatigue for dancers practicing for hours at a time. Clean seaming on wide runs." },
              { name: "Hospitality", desc: "Hotel room mirrors, spa feature walls, and restaurant mirror installations. Beveled and custom shapes available for design environments." },
              { name: "Medical Facilities", desc: "Cleanable, safety-backed mirrors for examination rooms, physical therapy spaces, and patient care areas." },
              { name: "Athletic Training", desc: "Functional mirror walls for training facilities, physical therapy gyms, and martial arts schools." },
              { name: "Retail & Fitting Rooms", desc: "Full-length fitting room mirrors, retail feature walls, and custom-shaped display mirrors." },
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
            Need a Mirror Quote?
          </h2>
          <p style={{ color: "var(--muted-2)", maxWidth: 440, margin: "0 auto 32px", lineHeight: 1.7 }}>
            Tell us the room dimensions, application, and any special requirements. We&apos;ll get back to you with a detailed quote.
          </p>
          <Link href="/contact" className="btn-primary">Request a Quote <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
