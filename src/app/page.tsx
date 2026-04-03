import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Layers,
  PanelTop,
  Sparkles,
  CheckCircle,
  MapPin,
  Award,
  Clock,
  Users,
  ChevronRight,
} from "lucide-react";

const services = [
  {
    icon: <Building2 size={24} />,
    title: "Storefronts",
    slug: "storefronts",
    desc: "Aluminum-framed glass entry systems for high-traffic commercial environments. Kawneer, Oldcastle, and YKK AP systems installed to spec.",
    tags: ["Entrances", "Transoms", "Sidelites", "ADA Compliance"],
  },
  {
    icon: <Layers size={24} />,
    title: "Curtain Walls",
    slug: "curtain-walls",
    desc: "Full structural glazing systems for mid- and high-rise commercial buildings. We handle engineering coordination, thermal performance, and field installation.",
    tags: ["Stick Systems", "Unitized", "Structural Silicone", "BIM Coordination"],
  },
  {
    icon: <PanelTop size={24} />,
    title: "Glass Walls & Herculite",
    slug: "glass-walls",
    desc: "Interior all-glass partitions and frameless heavy-glass door systems. Modern, open-concept aesthetics for offices, lobbies, and healthcare.",
    tags: ["Frameless Doors", "Herculite", "Interior Partitions", "Conference Rooms"],
  },
  {
    icon: <Sparkles size={24} />,
    title: "Wall Mirrors",
    slug: "mirrors",
    desc: "Commercial mirror supply and installation for fitness centers, dance studios, hospitality, and medical facilities. Custom shapes and beveled edges available.",
    tags: ["Fitness Centers", "Hospitality", "Healthcare", "Custom Shapes"],
  },
];

const stats = [
  { value: "60+",   label: "Years in Business", icon: <Clock size={20} /> },
  { value: "500+",  label: "Projects Completed", icon: <Award size={20} /> },
  { value: "2",     label: "States Served (VA & NC)", icon: <MapPin size={20} /> },
  { value: "100%",  label: "Licensed & Insured", icon: <CheckCircle size={20} /> },
];

const industries = [
  "Commercial Office",
  "Retail & Restaurant",
  "Healthcare",
  "Education",
  "Government",
  "Hospitality",
  "Industrial",
  "Mixed-Use",
];

const projects = [
  { title: "Oceanfront Retail Center", type: "Storefronts", location: "Virginia Beach, VA", size: "14,000 sq ft", className: "grad-storefront" },
  { title: "Harbor View Office Tower", type: "Curtain Walls", location: "Norfolk, VA", size: "22 stories", className: "grad-curtainwall" },
  { title: "Medical Arts Building", type: "Glass Walls", location: "Chesapeake, VA", size: "8,200 sq ft", className: "grad-glasswalls" },
  { title: "Downtown Mixed-Use", type: "Storefronts", location: "Richmond, VA", size: "6 retail bays", className: "grad-storefront" },
  { title: "Performing Arts Center", type: "Curtain Walls", location: "Raleigh, NC", size: "Facade system", className: "grad-curtainwall" },
  { title: "Athletic Training Facility", type: "Wall Mirrors", location: "Hampton Roads, VA", size: "4,500 sq ft", className: "grad-mirrors" },
];

const whyPoints = [
  {
    title: "In-house installation crews",
    desc: "We don't subcontract field work. Our own trained glaziers handle every install, ensuring accountability and quality control on every project.",
  },
  {
    title: "Design-assist capability",
    desc: "We engage early in the design process to provide material selection guidance, budget estimates, and constructability review before drawings are finalized.",
  },
  {
    title: "On-time delivery track record",
    desc: "We work in the schedule-driven environment of commercial construction. Our project management is built around your milestone dates.",
  },
  {
    title: "Full coordination package",
    desc: "Shop drawings, product submittals, LEED documentation, and as-builts — we deliver the paperwork your project requires.",
  },
];

export default function Home() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          overflow: "hidden",
          paddingTop: 100,
        }}
      >
        {/* Background layers */}
        <div
          className="grid-pattern"
          style={{ position: "absolute", inset: 0, zIndex: 0 }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 70% 60% at 60% 40%, rgba(56,189,248,0.08) 0%, transparent 65%),radial-gradient(ellipse 50% 50% at 20% 80%, rgba(14,165,233,0.05) 0%, transparent 60%),linear-gradient(180deg, rgba(7,9,26,0.3) 0%, var(--bg) 100%)",
            zIndex: 1,
          }}
        />

        {/* Floating glass panels — decorative */}
        <div
          className="animate-drift"
          style={{
            position: "absolute",
            right: "5%",
            top: "15%",
            width: "clamp(240px, 35vw, 480px)",
            height: "clamp(300px, 50vh, 560px)",
            background:
              "linear-gradient(135deg, rgba(56,189,248,0.04) 0%, rgba(14,165,233,0.02) 50%, transparent 100%)",
            border: "1px solid rgba(56,189,248,0.1)",
            borderRadius: 16,
            backdropFilter: "blur(2px)",
            zIndex: 1,
            transform: "rotate(-4deg)",
          }}
        />
        <div
          className="animate-drift"
          style={{
            position: "absolute",
            right: "12%",
            top: "25%",
            width: "clamp(160px, 22vw, 320px)",
            height: "clamp(200px, 35vh, 400px)",
            background:
              "linear-gradient(135deg, rgba(56,189,248,0.06) 0%, rgba(14,165,233,0.03) 100%)",
            border: "1px solid rgba(56,189,248,0.15)",
            borderRadius: 12,
            zIndex: 2,
            animationDelay: "-3s",
            transform: "rotate(2deg)",
          }}
        />

        {/* Hero content */}
        <div className="container" style={{ position: "relative", zIndex: 3 }}>
          <div style={{ maxWidth: 720 }}>
            <div
              className="animate-fade-up"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(56,189,248,0.08)",
                border: "1px solid rgba(56,189,248,0.2)",
                borderRadius: 100,
                padding: "6px 14px",
                fontSize: "0.75rem",
                color: "var(--accent)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                fontWeight: 600,
                marginBottom: 28,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  background: "var(--accent)",
                  borderRadius: "50%",
                  animation: "glow-pulse 2s ease-in-out infinite",
                }}
              />
              Commercial Glass Contractor · Norfolk, VA
            </div>

            <h1
              className="animate-fade-up delay-100"
              style={{
                fontFamily: "var(--font-barlow)",
                fontWeight: 800,
                fontSize: "clamp(3rem, 7vw, 6rem)",
                lineHeight: 1.0,
                textTransform: "uppercase",
                letterSpacing: "-0.01em",
                marginBottom: 24,
              }}
            >
              <span style={{ color: "#fff" }}>Precision Glass</span>
              <br />
              <span className="gradient-text">For Every Project.</span>
            </h1>

            <p
              className="animate-fade-up delay-200"
              style={{
                fontSize: "clamp(1rem, 1.5vw, 1.2rem)",
                color: "var(--muted-2)",
                maxWidth: 540,
                marginBottom: 40,
                lineHeight: 1.7,
              }}
            >
              Serving general contractors, developers, and building owners across
              Virginia and North Carolina for over{" "}
              <strong style={{ color: "var(--text)" }}>60 years</strong>. Storefronts,
              curtain walls, glass walls, and mirror installations — done right, on schedule.
            </p>

            <div
              className="animate-fade-up delay-300"
              style={{ display: "flex", gap: 14, flexWrap: "wrap" }}
            >
              <Link href="/contact" className="btn-primary">
                Request a Quote <ArrowRight size={16} />
              </Link>
              <Link href="/portfolio" className="btn-outline">
                View Our Work
              </Link>
            </div>

            {/* Trust badges */}
            <div
              className="animate-fade-up delay-400"
              style={{
                display: "flex",
                gap: 24,
                marginTop: 56,
                flexWrap: "wrap",
              }}
            >
              {["Licensed & Insured", "VA & NC Coverage", "Est. 1964"].map((b) => (
                <div
                  key={b}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    color: "var(--muted)",
                    fontSize: "0.8rem",
                    letterSpacing: "0.04em",
                  }}
                >
                  <CheckCircle size={14} color="var(--accent)" />
                  {b}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: 36,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            color: "var(--muted)",
            fontSize: "0.7rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            zIndex: 3,
          }}
        >
          <div
            style={{
              width: 1,
              height: 40,
              background: "linear-gradient(180deg, transparent, var(--accent))",
            }}
          />
          Scroll
        </div>
      </section>

      {/* ── STATS BAR ─────────────────────────────────────────── */}
      <section style={{ padding: "0", borderTop: "1px solid var(--border-2)", borderBottom: "1px solid var(--border-2)", background: "var(--surface)" }}>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: 0,
            }}
          >
            {stats.map((s, i) => (
              <div
                key={s.label}
                style={{
                  padding: "36px 28px",
                  borderRight: i < stats.length - 1 ? "1px solid var(--border-2)" : "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <div style={{ color: "var(--accent)", marginBottom: 4 }}>{s.icon}</div>
                <div
                  style={{
                    fontFamily: "var(--font-barlow)",
                    fontWeight: 800,
                    fontSize: "2.5rem",
                    color: "#fff",
                    lineHeight: 1,
                  }}
                >
                  {s.value}
                </div>
                <div style={{ color: "var(--muted)", fontSize: "0.78rem", textAlign: "center", letterSpacing: "0.04em" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <p
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.12em",
                color: "var(--accent)",
                textTransform: "uppercase",
                fontWeight: 600,
                marginBottom: 12,
              }}
            >
              What We Do
            </p>
            <h2
              style={{
                fontFamily: "var(--font-barlow)",
                fontWeight: 800,
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                textTransform: "uppercase",
                color: "#fff",
                letterSpacing: "0.01em",
                marginBottom: 16,
              }}
            >
              Commercial Glass Services
            </h2>
            <p style={{ color: "var(--muted-2)", maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
              From single-door entrances to full building envelope systems — we have the crews, experience, and manufacturer relationships to deliver.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 20,
            }}
          >
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} style={{ textDecoration: "none" }}>
                <div
                  className="glass-card"
                  style={{ padding: "32px 28px", height: "100%", display: "flex", flexDirection: "column", gap: 20 }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div className="icon-wrap">{s.icon}</div>
                    <h3
                      style={{
                        fontFamily: "var(--font-barlow)",
                        fontWeight: 700,
                        fontSize: "1.3rem",
                        color: "#fff",
                        textTransform: "uppercase",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {s.title}
                    </h3>
                  </div>

                  <p style={{ color: "var(--muted-2)", fontSize: "0.9rem", lineHeight: 1.7, flex: 1 }}>
                    {s.desc}
                  </p>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          padding: "3px 10px",
                          background: "rgba(56,189,248,0.07)",
                          border: "1px solid rgba(56,189,248,0.15)",
                          borderRadius: 4,
                          fontSize: "0.72rem",
                          color: "var(--accent)",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      color: "var(--accent)",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      letterSpacing: "0.04em",
                      marginTop: "auto",
                    }}
                  >
                    Learn More <ArrowRight size={14} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY GLASS CORP ─────────────────────────────────────── */}
      <section
        className="section"
        style={{
          background: "var(--surface)",
          borderTop: "1px solid var(--border-2)",
          borderBottom: "1px solid var(--border-2)",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 80,
              alignItems: "center",
            }}
          >
            {/* Left */}
            <div>
              <p
                style={{
                  fontSize: "0.75rem",
                  letterSpacing: "0.12em",
                  color: "var(--accent)",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  marginBottom: 12,
                }}
              >
                Why Choose Us
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-barlow)",
                  fontWeight: 800,
                  fontSize: "clamp(2rem, 4vw, 3.2rem)",
                  textTransform: "uppercase",
                  color: "#fff",
                  marginBottom: 20,
                  lineHeight: 1.05,
                }}
              >
                Built for the
                <br />
                <span className="gradient-text">Commercial GC</span>
              </h2>
              <p style={{ color: "var(--muted-2)", lineHeight: 1.7, marginBottom: 32 }}>
                We understand how commercial construction projects work — budgets, schedules, submittals, and coordination. We operate as a professional subcontractor partner, not just a supplier.
              </p>
              <Link href="/about" className="btn-outline">
                About Our Company <ArrowRight size={14} />
              </Link>
            </div>

            {/* Right */}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {whyPoints.map((p) => (
                <div
                  key={p.title}
                  style={{
                    display: "flex",
                    gap: 16,
                    padding: "20px 24px",
                    background: "var(--surface-2)",
                    border: "1px solid var(--border-2)",
                    borderRadius: 10,
                    transition: "border-color 0.2s",
                  }}
                >
                  <CheckCircle size={18} color="var(--accent)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <div style={{ fontWeight: 600, color: "#fff", fontSize: "0.9rem", marginBottom: 4 }}>
                      {p.title}
                    </div>
                    <div style={{ color: "var(--muted)", fontSize: "0.85rem", lineHeight: 1.6 }}>
                      {p.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 767px) {
            .why-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
          }
        `}</style>
      </section>

      {/* ── PORTFOLIO PREVIEW ──────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: 48,
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <div>
              <p
                style={{
                  fontSize: "0.75rem",
                  letterSpacing: "0.12em",
                  color: "var(--accent)",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  marginBottom: 12,
                }}
              >
                Recent Work
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-barlow)",
                  fontWeight: 800,
                  fontSize: "clamp(2rem, 4vw, 3.2rem)",
                  textTransform: "uppercase",
                  color: "#fff",
                }}
              >
                Featured Projects
              </h2>
            </div>
            <Link href="/portfolio" className="btn-outline" style={{ flexShrink: 0 }}>
              View All Projects <ChevronRight size={14} />
            </Link>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 16,
            }}
          >
            {projects.map((p) => (
              <Link key={p.title} href="/portfolio" style={{ textDecoration: "none" }}>
                <div
                  className="hover-card"
                  style={{
                    borderRadius: 12,
                    overflow: "hidden",
                    border: "1px solid var(--border-2)",
                    cursor: "pointer",
                  }}
                >
                  {/* Project visual */}
                  <div
                    className={p.className}
                    style={{
                      height: 200,
                      position: "relative",
                      display: "flex",
                      alignItems: "flex-end",
                      padding: "20px 24px",
                    }}
                  >
                    {/* Glass grid overlay */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        backgroundImage:
                          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
                        backgroundSize: "40px 40px",
                      }}
                    />
                    <span
                      style={{
                        position: "relative",
                        padding: "4px 10px",
                        background: "rgba(56,189,248,0.15)",
                        border: "1px solid rgba(56,189,248,0.3)",
                        borderRadius: 4,
                        fontSize: "0.72rem",
                        color: "var(--accent)",
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                      }}
                    >
                      {p.type}
                    </span>
                  </div>

                  {/* Info */}
                  <div
                    style={{
                      padding: "20px 24px",
                      background: "var(--surface)",
                    }}
                  >
                    <h3
                      style={{
                        fontFamily: "var(--font-barlow)",
                        fontWeight: 700,
                        fontSize: "1.1rem",
                        color: "#fff",
                        textTransform: "uppercase",
                        marginBottom: 6,
                        letterSpacing: "0.04em",
                      }}
                    >
                      {p.title}
                    </h3>
                    <div
                      style={{
                        display: "flex",
                        gap: 16,
                        color: "var(--muted)",
                        fontSize: "0.8rem",
                      }}
                    >
                      <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                        <MapPin size={11} /> {p.location}
                      </span>
                      <span>{p.size}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── INDUSTRIES ─────────────────────────────────────────── */}
      <section
        className="section-sm"
        style={{
          background: "var(--surface)",
          borderTop: "1px solid var(--border-2)",
          borderBottom: "1px solid var(--border-2)",
        }}
      >
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <p
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.12em",
                color: "var(--accent)",
                textTransform: "uppercase",
                fontWeight: 600,
                marginBottom: 12,
              }}
            >
              Who We Serve
            </p>
            <h2
              style={{
                fontFamily: "var(--font-barlow)",
                fontWeight: 800,
                fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
                textTransform: "uppercase",
                color: "#fff",
              }}
            >
              Industries We Work In
            </h2>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              justifyContent: "center",
            }}
          >
            {industries.map((ind) => (
              <div
                key={ind}
                style={{
                  padding: "10px 22px",
                  background: "var(--surface-2)",
                  border: "1px solid var(--border-2)",
                  borderRadius: 6,
                  fontSize: "0.875rem",
                  color: "var(--muted-2)",
                  fontWeight: 500,
                  transition: "border-color 0.2s, color 0.2s",
                }}
              >
                {ind}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COVERAGE ──────────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
            <div>
              <p
                style={{
                  fontSize: "0.75rem",
                  letterSpacing: "0.12em",
                  color: "var(--accent)",
                  textTransform: "uppercase",
                  fontWeight: 600,
                  marginBottom: 12,
                }}
              >
                Service Area
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-barlow)",
                  fontWeight: 800,
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  textTransform: "uppercase",
                  color: "#fff",
                  marginBottom: 20,
                }}
              >
                Virginia &<br />
                <span className="gradient-text">North Carolina</span>
              </h2>
              <p style={{ color: "var(--muted-2)", lineHeight: 1.7, marginBottom: 32 }}>
                Headquartered in Norfolk, VA, we mobilize crews across the entire Hampton Roads region and travel for larger commercial projects throughout Virginia and North Carolina.
              </p>
              <Link href="/contact" className="btn-primary">
                Discuss Your Project <ArrowRight size={16} />
              </Link>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 10,
              }}
            >
              {[
                { city: "Hampton Roads", note: "Primary market" },
                { city: "Virginia Beach", note: "VA" },
                { city: "Richmond", note: "VA" },
                { city: "Charlottesville", note: "VA" },
                { city: "Roanoke", note: "VA" },
                { city: "Raleigh-Durham", note: "NC" },
                { city: "Charlotte", note: "NC" },
                { city: "Greensboro", note: "NC" },
              ].map((c) => (
                <div
                  key={c.city}
                  style={{
                    padding: "14px 16px",
                    background: "var(--surface)",
                    border: "1px solid var(--border-2)",
                    borderRadius: 8,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ color: "var(--text)", fontSize: "0.875rem", fontWeight: 500 }}>{c.city}</span>
                  <span
                    style={{
                      fontSize: "0.7rem",
                      color: c.note === "Primary market" ? "var(--accent)" : "var(--muted)",
                      letterSpacing: "0.04em",
                      background: c.note === "Primary market" ? "var(--accent-dim)" : "transparent",
                      padding: c.note === "Primary market" ? "2px 6px" : "0",
                      borderRadius: 4,
                    }}
                  >
                    {c.note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────────── */}
      <section
        style={{
          padding: "100px 0",
          background: "var(--surface)",
          borderTop: "1px solid var(--border-2)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(56,189,248,0.05), transparent)",
          }}
        />
        <div className="container" style={{ position: "relative", textAlign: "center" }}>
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
            Start a Project
          </p>
          <h2
            style={{
              fontFamily: "var(--font-barlow)",
              fontWeight: 800,
              fontSize: "clamp(2.4rem, 5vw, 4rem)",
              textTransform: "uppercase",
              color: "#fff",
              marginBottom: 20,
            }}
          >
            Let&apos;s Get to Work
          </h2>
          <p style={{ color: "var(--muted-2)", maxWidth: 480, margin: "0 auto 40px", lineHeight: 1.7 }}>
            Send us your plans, specs, or just a description of what you need. We&apos;ll put together a detailed scope and budget — no obligation.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" className="btn-primary">
              Request a Quote <ArrowRight size={16} />
            </Link>
            <a href="tel:7576254464" className="btn-outline">
              Call (757) 625-4464
            </a>
          </div>
          <div
            style={{
              display: "flex",
              gap: 32,
              justifyContent: "center",
              marginTop: 48,
              flexWrap: "wrap",
            }}
          >
            {[
              { icon: <Users size={14} />, text: "Dedicated project manager" },
              { icon: <Clock size={14} />, text: "Response within 1 business day" },
              { icon: <Award size={14} />, text: "60+ years of experience" },
            ].map((item) => (
              <div
                key={item.text}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  color: "var(--muted)",
                  fontSize: "0.82rem",
                }}
              >
                <span style={{ color: "var(--accent)" }}>{item.icon}</span>
                {item.text}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
