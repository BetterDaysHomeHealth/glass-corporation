import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle, Award, Users, Wrench, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Glass Corporation has been a trusted commercial glass contractor in Virginia since 1964. Learn about our history, capabilities, and the team behind the work.",
};

const timeline = [
  {
    year: "1964",
    title: "Founded in Norfolk",
    desc: "Glass Corporation opens its doors at a small shop in Norfolk, VA, focusing on residential and light commercial glass work for the Hampton Roads market.",
  },
  {
    year: "1975",
    title: "First Major Curtain Wall",
    desc: "Awarded the glazing contract for a downtown Norfolk office building — our first large-scale curtain wall project and a turning point in our commercial focus.",
  },
  {
    year: "1985",
    title: "Expanded to North Carolina",
    desc: "Growing demand from regional GCs and developers pushes us south. We begin taking on projects across the NC market with established crews.",
  },
  {
    year: "1995",
    title: "Moved to Current Facility",
    desc: "Relocated to our current fabrication and operations facility at 601 E. 20th Street, Norfolk — purpose-built to support larger commercial project volume.",
  },
  {
    year: "2005",
    title: "200th Commercial Project",
    desc: "Completed our 200th commercial contract, a milestone that represented nearly four decades of consistent delivery for general contractors across the region.",
  },
  {
    year: "2015",
    title: "BIM & Design-Assist Capability",
    desc: "Invested in BIM coordination capability, allowing us to engage earlier in the design phase and provide real-time glazing input for complex curtain wall systems.",
  },
  {
    year: "2024",
    title: "60th Anniversary",
    desc: "Six decades in business — still family-operated, still Norfolk-based, still focused on the commercial construction relationships we've built over a lifetime.",
  },
];

const values = [
  {
    icon: <Award size={22} />,
    title: "Craftsmanship",
    desc: "We hold ourselves to the standard of the finished product, not just the schedule. Every install is measured, detailed, and inspected by our own glaziers.",
  },
  {
    icon: <Users size={22} />,
    title: "Subcontractor Partnership",
    desc: "GCs need subs who respond, submit on time, and stay on the schedule. We understand our role and execute it professionally.",
  },
  {
    icon: <Wrench size={22} />,
    title: "Self-Performing Crews",
    desc: "No layers of lower-tier subs. Our glaziers are employees, not day labor. That accountability shows in the work.",
  },
  {
    icon: <Shield size={22} />,
    title: "Full Documentation",
    desc: "Shop drawings, submittals, LEED documentation, warranties, and as-builts — complete without chasing.",
  },
];

const clients = [
  "General Contractors",
  "Developers",
  "Architects",
  "Building Owners",
  "Facility Managers",
  "Municipalities",
];

export default function About() {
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
        <div
          className="grid-pattern"
          style={{ position: "absolute", inset: 0, opacity: 0.6 }}
        />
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
            About Us
          </p>
          <h1
            style={{
              fontFamily: "var(--font-barlow)",
              fontWeight: 800,
              fontSize: "clamp(2.4rem, 5vw, 4.5rem)",
              textTransform: "uppercase",
              color: "#fff",
              lineHeight: 1.05,
              maxWidth: 700,
              marginBottom: 24,
            }}
          >
            60 Years of Commercial Glass.
            <br />
            <span className="gradient-text">Still Norfolk-Based.</span>
          </h1>
          <p
            style={{
              color: "var(--muted-2)",
              fontSize: "1.05rem",
              maxWidth: 580,
              lineHeight: 1.7,
              marginBottom: 36,
            }}
          >
            Glass Corporation has been a trusted commercial glass contractor in the Hampton Roads region since 1964. Family-operated, self-performing, and built around long-term relationships with general contractors and developers.
          </p>
          <Link href="/contact" className="btn-primary">
            Work With Us <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Values */}
      <section className="section" style={{ background: "var(--surface)", borderBottom: "1px solid var(--border-2)" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <h2
              style={{
                fontFamily: "var(--font-barlow)",
                fontWeight: 800,
                fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                textTransform: "uppercase",
                color: "#fff",
                marginBottom: 12,
              }}
            >
              How We Work
            </h2>
            <p style={{ color: "var(--muted-2)", maxWidth: 480, margin: "0 auto", lineHeight: 1.7 }}>
              The principles that have kept our GC partners coming back for decades.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 20,
            }}
          >
            {values.map((v) => (
              <div key={v.title} className="glass-card" style={{ padding: "28px 24px" }}>
                <div className="icon-wrap" style={{ marginBottom: 16 }}>{v.icon}</div>
                <h3
                  style={{
                    fontFamily: "var(--font-barlow)",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    textTransform: "uppercase",
                    color: "#fff",
                    marginBottom: 10,
                    letterSpacing: "0.04em",
                  }}
                >
                  {v.title}
                </h3>
                <p style={{ color: "var(--muted-2)", fontSize: "0.875rem", lineHeight: 1.7 }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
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
              Our History
            </p>
            <h2
              style={{
                fontFamily: "var(--font-barlow)",
                fontWeight: 800,
                fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                textTransform: "uppercase",
                color: "#fff",
              }}
            >
              Six Decades, One Market
            </h2>
          </div>

          <div style={{ maxWidth: 760, margin: "0 auto", position: "relative" }}>
            {/* Vertical line */}
            <div
              style={{
                position: "absolute",
                left: 80,
                top: 0,
                bottom: 0,
                width: 1,
                background: "linear-gradient(180deg, transparent, var(--accent), transparent)",
                opacity: 0.2,
              }}
            />

            {timeline.map((item, i) => (
              <div
                key={item.year}
                style={{
                  display: "flex",
                  gap: 32,
                  paddingBottom: i < timeline.length - 1 ? 40 : 0,
                  position: "relative",
                }}
              >
                {/* Year */}
                <div
                  style={{
                    width: 64,
                    flexShrink: 0,
                    fontFamily: "var(--font-barlow)",
                    fontWeight: 800,
                    fontSize: "1.1rem",
                    color: "var(--accent)",
                    paddingTop: 20,
                    textAlign: "right",
                  }}
                >
                  {item.year}
                </div>

                {/* Dot */}
                <div
                  style={{
                    position: "relative",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "flex-start",
                    paddingTop: 24,
                    width: 16,
                  }}
                >
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      background: "var(--accent)",
                      borderRadius: "50%",
                      boxShadow: "0 0 12px rgba(56,189,248,0.5)",
                      marginLeft: 3,
                    }}
                  />
                </div>

                {/* Content */}
                <div
                  style={{
                    flex: 1,
                    background: "var(--surface)",
                    border: "1px solid var(--border-2)",
                    borderRadius: 10,
                    padding: "20px 24px",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "var(--font-barlow)",
                      fontWeight: 700,
                      fontSize: "1.1rem",
                      color: "#fff",
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                      marginBottom: 8,
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ color: "var(--muted-2)", fontSize: "0.875rem", lineHeight: 1.7 }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section
        className="section-sm"
        style={{
          background: "var(--surface)",
          borderTop: "1px solid var(--border-2)",
          borderBottom: "1px solid var(--border-2)",
        }}
      >
        <div className="container" style={{ textAlign: "center" }}>
          <h2
            style={{
              fontFamily: "var(--font-barlow)",
              fontWeight: 800,
              fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
              textTransform: "uppercase",
              color: "#fff",
              marginBottom: 12,
            }}
          >
            Who We Work With
          </h2>
          <p style={{ color: "var(--muted-2)", marginBottom: 36, lineHeight: 1.7 }}>
            Our clients are the professionals who build commercial Virginia and North Carolina.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center" }}>
            {clients.map((c) => (
              <div
                key={c}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 20px",
                  background: "var(--surface-2)",
                  border: "1px solid var(--border-2)",
                  borderRadius: 6,
                  fontSize: "0.875rem",
                  color: "var(--muted-2)",
                }}
              >
                <CheckCircle size={13} color="var(--accent)" />
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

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
            Ready to Work Together?
          </h2>
          <p style={{ color: "var(--muted-2)", maxWidth: 440, margin: "0 auto 36px", lineHeight: 1.7 }}>
            Send us your project info — plans, scope, or just a description — and we&apos;ll get back to you within one business day.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" className="btn-primary">
              Get a Quote <ArrowRight size={16} />
            </Link>
            <Link href="/portfolio" className="btn-outline">
              View Our Work
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
