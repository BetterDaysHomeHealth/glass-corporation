import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Layers, PanelTop, Sparkles, CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Commercial glass services including storefronts, curtain walls, glass walls, herculite doors, and mirror installations for contractors and developers in Virginia and North Carolina.",
};

const services = [
  {
    id: "storefronts",
    icon: <Building2 size={28} />,
    title: "Storefronts",
    slug: "storefronts",
    summary:
      "Aluminum-framed glass storefront and entrance systems for high-traffic commercial environments. From single-door entries to multi-panel facades.",
    detail:
      "We supply and install commercial-grade aluminum storefront systems for office buildings, retail centers, medical facilities, schools, and government buildings. Systems are available in thermally broken and non-thermally broken aluminum frames to meet energy code requirements. We coordinate with glazing specifications, architect submittals, and GC schedules to ensure the work fits the project sequence.",
    specs: [
      "Thermally broken and standard aluminum framing",
      "Single, double, and automatic entry configurations",
      "ADA-compliant hardware packages",
      "Storefront glass: clear, tinted, low-e, laminated",
      "Manufacturers: Kawneer, Oldcastle, YKK AP, US Aluminum",
      "Full submittal and shop drawing package",
    ],
    applications: ["Office Buildings", "Retail Centers", "Medical Facilities", "Schools", "Government Buildings", "Mixed-Use Development"],
  },
  {
    id: "curtain-walls",
    icon: <Layers size={28} />,
    title: "Curtain Walls",
    slug: "curtain-walls",
    summary:
      "Structural glazing systems for mid-rise and high-rise commercial buildings. Full engineering coordination, thermal performance, and field installation.",
    detail:
      "Curtain wall is the most technically demanding glazing scope on commercial projects. We've been installing curtain wall systems since the 1970s. We work in design-assist and design-bid-build delivery, engage early in the drawing process, and carry the work from submittals through final punch-list. Our crews are trained to coordinate with structural steel, concrete, and roofing scopes to minimize field conflicts.",
    specs: [
      "Stick-built and unitized curtain wall systems",
      "Structural silicone glazing (SSG)",
      "Spandrel and vision glass panels",
      "Thermal break and high-performance framing",
      "BIM coordination and clash detection",
      "LEED documentation package available",
    ],
    applications: ["Mid-Rise Office", "High-Rise Residential", "Hospitality", "Institutional", "Mixed-Use Towers", "Campus Buildings"],
  },
  {
    id: "glass-walls",
    icon: <PanelTop size={28} />,
    title: "Glass Walls & Herculite",
    slug: "glass-walls",
    summary:
      "Interior all-glass partitions and frameless heavy-glass door systems. Modern, open aesthetics for offices, lobbies, and healthcare environments.",
    detail:
      "All-glass interior systems — commonly referred to as herculite systems — use thick tempered or laminated glass without traditional aluminum framing at the door face. This creates a clean, high-end look appropriate for corporate lobbies, healthcare corridors, and modern office fit-outs. We also install full-height glass partition walls, conference room glazing systems, and demountable glass wall systems.",
    specs: [
      "3/4\" and 1\" tempered glass panels",
      "Frameless pivot and swing door hardware",
      "Balanced door and floor spring systems",
      "Patch fittings, clamps, and spider fittings",
      "Privacy film integration available",
      "Fire-rated glass assemblies (where required)",
    ],
    applications: ["Corporate Lobbies", "Office Fit-Outs", "Healthcare Corridors", "Hotels", "Conference Rooms", "Retail Interiors"],
  },
  {
    id: "mirrors",
    icon: <Sparkles size={28} />,
    title: "Wall Mirrors",
    slug: "mirrors",
    summary:
      "Commercial mirror supply and installation for fitness centers, dance studios, hospitality, and medical facilities. Custom shapes and sizes available.",
    detail:
      "Commercial mirror work requires precise templating, proper backing and adhesive systems, and clean seaming on large runs. We supply float mirror, low-distortion mirror, and safety-backed mirror depending on application requirements. Standard 1/4\" and 3/16\" glass is available, along with beveled edge and custom shape options for feature installations.",
    specs: [
      "1/4\" and 3/16\" float mirror",
      "Low-distortion mirror for dance and athletic use",
      "Safety-backed mirror (ANSI Z97.1 compliant)",
      "Beveled edge, flat polish, and pencil edge options",
      "Frameless and framed installation",
      "Adhesive, J-channel, and rosette mounting systems",
    ],
    applications: ["Fitness Centers", "Dance Studios", "Hotel Rooms", "Medical Facilities", "Spas", "Retail Fitting Rooms"],
  },
];

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          paddingTop: 140,
          paddingBottom: 80,
          background:
            "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(56,189,248,0.07), transparent), var(--bg)",
          borderBottom: "1px solid var(--border-2)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div className="grid-pattern" style={{ position: "absolute", inset: 0, opacity: 0.6 }} />
        <div className="container" style={{ position: "relative" }}>
          <p
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.12em",
              color: "var(--accent)",
              textTransform: "uppercase",
              fontWeight: 600,
              marginBottom: 16,
            }}
          >
            What We Do
          </p>
          <h1
            style={{
              fontFamily: "var(--font-barlow)",
              fontWeight: 800,
              fontSize: "clamp(2.4rem, 5vw, 4.5rem)",
              textTransform: "uppercase",
              color: "#fff",
              lineHeight: 1.05,
              maxWidth: 680,
              marginBottom: 24,
            }}
          >
            Commercial Glass
            <br />
            <span className="gradient-text">From Entry to Envelope</span>
          </h1>
          <p
            style={{
              color: "var(--muted-2)",
              fontSize: "1.05rem",
              maxWidth: 560,
              lineHeight: 1.7,
            }}
          >
            Four core service lines covering every glazing scope on commercial construction projects — with the crews and manufacturer relationships to back it up.
          </p>
        </div>
      </section>

      {/* Service detail sections */}
      {services.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className="section"
          style={{
            background: i % 2 === 1 ? "var(--surface)" : "var(--bg)",
            borderBottom: "1px solid var(--border-2)",
          }}
        >
          <div className="container">
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 64,
                alignItems: "start",
              }}
            >
              {/* Left */}
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    marginBottom: 24,
                  }}
                >
                  <div className="icon-wrap" style={{ width: 56, height: 56 }}>{s.icon}</div>
                  <h2
                    style={{
                      fontFamily: "var(--font-barlow)",
                      fontWeight: 800,
                      fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
                      textTransform: "uppercase",
                      color: "#fff",
                      letterSpacing: "0.02em",
                    }}
                  >
                    {s.title}
                  </h2>
                </div>
                <p
                  style={{
                    color: "var(--muted-2)",
                    fontSize: "1rem",
                    lineHeight: 1.8,
                    marginBottom: 20,
                  }}
                >
                  {s.summary}
                </p>
                <p
                  style={{
                    color: "var(--muted)",
                    fontSize: "0.9rem",
                    lineHeight: 1.8,
                    marginBottom: 32,
                  }}
                >
                  {s.detail}
                </p>
                <Link href={`/services/${s.slug}`} className="btn-primary">
                  Full Service Details <ArrowRight size={16} />
                </Link>
              </div>

              {/* Right */}
              <div>
                <div
                  style={{
                    background: "var(--surface-2)",
                    border: "1px solid var(--border-2)",
                    borderRadius: 12,
                    padding: "28px 28px",
                    marginBottom: 16,
                  }}
                >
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
                    Specifications & Capabilities
                  </h4>
                  <ul style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {s.specs.map((spec) => (
                      <li
                        key={spec}
                        style={{
                          display: "flex",
                          gap: 10,
                          color: "var(--muted-2)",
                          fontSize: "0.875rem",
                          lineHeight: 1.5,
                        }}
                      >
                        <CheckCircle size={14} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
                        {spec}
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  style={{
                    background: "var(--surface-2)",
                    border: "1px solid var(--border-2)",
                    borderRadius: 12,
                    padding: "24px 28px",
                  }}
                >
                  <h4
                    style={{
                      fontFamily: "var(--font-barlow)",
                      fontWeight: 700,
                      fontSize: "0.75rem",
                      color: "var(--accent)",
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      marginBottom: 16,
                    }}
                  >
                    Common Applications
                  </h4>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {s.applications.map((app) => (
                      <span
                        key={app}
                        style={{
                          padding: "4px 12px",
                          background: "rgba(56,189,248,0.07)",
                          border: "1px solid rgba(56,189,248,0.15)",
                          borderRadius: 4,
                          fontSize: "0.78rem",
                          color: "var(--muted-2)",
                        }}
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <h2
            style={{
              fontFamily: "var(--font-barlow)",
              fontWeight: 800,
              fontSize: "clamp(2rem, 4vw, 3rem)",
              textTransform: "uppercase",
              color: "#fff",
              marginBottom: 16,
            }}
          >
            Not Sure What You Need?
          </h2>
          <p style={{ color: "var(--muted-2)", maxWidth: 460, margin: "0 auto 36px", lineHeight: 1.7 }}>
            Send us your plans or describe the scope and we&apos;ll help you identify the right system, spec, and budget range.
          </p>
          <Link href="/contact" className="btn-primary">
            Talk to Our Team <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </>
  );
}
