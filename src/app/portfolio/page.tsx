"use client";

import Link from "next/link";
import { useState } from "react";
import { MapPin, ArrowRight } from "lucide-react";

const GC_CDN = "https://www.glasscorporation.com/wp-content/uploads/2024/07";

const projects = [
  {
    title: "Hampton Roads Commercial Center",
    type: "Storefronts",
    location: "Virginia Beach, VA",
    size: "Retail storefront",
    year: "2024",
    desc: "Full-width storefront glass system for a single-story commercial build-out. Wide display windows and glass entry door with canopy overhangs.",
    img: `${GC_CDN}/hampton-roads-commercial-glass_02.jpg`,
  },
  {
    title: "Norfolk Office Tower",
    type: "Curtain Walls",
    location: "Norfolk, VA",
    size: "3-story facade",
    year: "2024",
    desc: "Extensive curtain wall glazing covering nearly the entire facade of a 3-story red brick office building. Dark reflective glass in grid-pattern aluminum framing across all floors.",
    img: `${GC_CDN}/hampton-roads-commercial-glass_04.jpg`,
  },
  {
    title: "Hampton Roads Office Building",
    type: "Curtain Walls",
    location: "Hampton Roads, VA",
    size: "Full envelope",
    year: "2024",
    desc: "Blue-tinted reflective curtain wall glazing across all floors of a 3-story commercial office building. Aluminum-framed storefront at ground level.",
    img: `${GC_CDN}/hampton-roads-commercial-glass_01.jpg`,
  },
  {
    title: "Coastal Storage Facility",
    type: "Curtain Walls",
    location: "Hampton Roads, VA",
    size: "Corner curtain wall",
    year: "2023",
    desc: "Dark-tinted curtain wall glass spanning the upper floors of a corner commercial facility. Storefront glass at ground level with brick and stucco upper sections.",
    img: `${GC_CDN}/hampton-roads-commercial-glass_03.jpg`,
  },
  {
    title: "Performing Arts Center",
    type: "Curtain Walls",
    location: "Raleigh, NC",
    size: "Lobby facade system",
    year: "2021",
    desc: "Unitized curtain wall system for the lobby facade of a regional performing arts center. High-performance low-e glazing with custom fritted glass panels.",
    className: "grad-curtainwall",
  },
  {
    title: "Athletic Training Facility",
    type: "Wall Mirrors",
    location: "Hampton, VA",
    size: "4,500 sq ft",
    year: "2023",
    desc: "Full-wall low-distortion mirror installation across three training floors. Safety-backed, precisely seamed, installed around mechanical clearances.",
    className: "grad-mirrors",
  },
  {
    title: "University Science Hall",
    type: "Storefronts",
    location: "Charlottesville, VA",
    size: "Campus building entry",
    year: "2022",
    desc: "Main entry storefront system for a new university science building. Coordinated with the structural and mechanical opening schedule.",
    className: "grad-storefront",
  },
  {
    title: "Waterfront Hotel",
    type: "Curtain Walls",
    location: "Virginia Beach, VA",
    size: "Ocean-facing facade",
    year: "2020",
    desc: "Coastal-rated curtain wall system for a 12-story oceanfront hotel. Impact-rated glazing, thermally broken framing, high wind load specification.",
    className: "grad-curtainwall",
  },
  {
    title: "Corporate Headquarters Lobby",
    type: "Glass Walls",
    location: "Richmond, VA",
    size: "Lobby + 4 floors",
    year: "2021",
    desc: "All-glass entry vestibule and floor-to-ceiling interior glass partitions across four floors of a corporate headquarters renovation.",
    className: "grad-glasswalls",
  },
  {
    title: "Fitness & Wellness Center",
    type: "Wall Mirrors",
    location: "Norfolk, VA",
    size: "3 studios + gym floor",
    year: "2022",
    desc: "Low-distortion mirror installation in three group fitness studios and a main gym floor. J-channel mount with beveled edges.",
    className: "grad-mirrors",
  },
  {
    title: "Government Services Building",
    type: "Storefronts",
    location: "Chesapeake, VA",
    size: "3-story entry facade",
    year: "2021",
    desc: "GSA-spec aluminum storefront system for a municipal government building. Full ADA compliance, security glazing, submitted package included.",
    className: "grad-storefront",
  },
  {
    title: "Tech Campus Phase 1",
    type: "Glass Walls",
    location: "Raleigh, NC",
    size: "180,000 sq ft campus",
    year: "2020",
    desc: "Interior glazing package across a large tech campus fit-out. Conference room glass, lobby herculite doors, and open-office partition systems.",
    className: "grad-glasswalls",
  },
];

const filters = ["All", "Storefronts", "Curtain Walls", "Glass Walls", "Wall Mirrors"];

export default function Portfolio() {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? projects : projects.filter((p) => p.type === active);

  return (
    <>
      <section
        style={{
          paddingTop: 140,
          paddingBottom: 80,
          backgroundImage: `url(${GC_CDN}/hampton-roads-commercial-glass_01.jpg)`,
          backgroundSize: "cover",
          backgroundPosition: "center 40%",
          borderBottom: "1px solid var(--border-2)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(105deg, rgba(11,11,11,0.92) 0%, rgba(11,11,11,0.75) 60%, rgba(11,11,11,0.5) 100%)" }} />
        <div className="container" style={{ position: "relative" }}>
          <p style={{ fontSize: "0.75rem", letterSpacing: "0.12em", color: "var(--accent)", textTransform: "uppercase", fontWeight: 600, marginBottom: 16 }}>
            Our Work
          </p>
          <h1
            style={{
              fontFamily: "var(--font-barlow)",
              fontWeight: 800,
              fontSize: "clamp(2.4rem, 5vw, 4.5rem)",
              textTransform: "uppercase",
              color: "#fff",
              lineHeight: 1.05,
              maxWidth: 640,
              marginBottom: 24,
            }}
          >
            Project Portfolio
          </h1>
          <p style={{ color: "var(--muted-2)", fontSize: "1.05rem", maxWidth: 540, lineHeight: 1.7 }}>
            A selection of commercial glass projects completed across Virginia and North Carolina. Storefronts, curtain walls, glass walls, and mirrors.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Filter pills */}
          <div style={{ display: "flex", gap: 8, marginBottom: 48, flexWrap: "wrap" }}>
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                style={{
                  padding: "8px 18px",
                  borderRadius: 6,
                  border: "1px solid",
                  borderColor: active === f ? "var(--accent)" : "var(--border-2)",
                  background: active === f ? "var(--accent-dim)" : "transparent",
                  color: active === f ? "var(--accent)" : "var(--muted-2)",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))",
              gap: 20,
            }}
          >
            {filtered.map((p) => (
              <div
                key={p.title}
                className="hover-card"
                style={{
                  borderRadius: 12,
                  overflow: "hidden",
                  border: "1px solid var(--border-2)",
                  background: "var(--surface)",
                }}
              >
                {/* Visual */}
                <div
                  className={"img" in p && p.img ? undefined : ("className" in p ? (p as {className?: string}).className : undefined)}
                  style={{
                    height: 220,
                    position: "relative",
                    display: "flex",
                    alignItems: "flex-end",
                    padding: "16px 20px",
                    backgroundImage: "img" in p && p.img ? `url(${p.img})` : undefined,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "img" in p && p.img
                        ? "linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.6) 100%)"
                        : "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)",
                    }}
                  />
                  <div style={{ position: "relative", display: "flex", gap: 6 }}>
                    <span
                      style={{
                        padding: "3px 9px",
                        background: "rgba(0,0,0,0.55)",
                        border: "1px solid rgba(255,255,255,0.2)",
                        borderRadius: 4,
                        fontSize: "0.68rem",
                        color: "#fff",
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                      }}
                    >
                      {p.type}
                    </span>
                    <span
                      style={{
                        padding: "3px 9px",
                        background: "rgba(0,0,0,0.3)",
                        borderRadius: 4,
                        fontSize: "0.68rem",
                        color: "rgba(255,255,255,0.5)",
                        letterSpacing: "0.04em",
                      }}
                    >
                      {p.year}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div style={{ padding: "20px 24px 24px" }}>
                  <h3
                    style={{
                      fontFamily: "var(--font-barlow)",
                      fontWeight: 700,
                      fontSize: "1.1rem",
                      color: "#fff",
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                      marginBottom: 6,
                    }}
                  >
                    {p.title}
                  </h3>
                  <div style={{ display: "flex", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--muted)", fontSize: "0.78rem" }}>
                      <MapPin size={11} /> {p.location}
                    </span>
                    <span style={{ color: "var(--muted)", fontSize: "0.78rem" }}>{p.size}</span>
                  </div>
                  <p style={{ color: "var(--muted)", fontSize: "0.85rem", lineHeight: 1.6 }}>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "80px 0", color: "var(--muted)" }}>
              No projects in this category yet.
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ background: "var(--surface)", borderTop: "1px solid var(--border-2)" }}>
        <div className="container" style={{ textAlign: "center" }}>
          <h2 style={{ fontFamily: "var(--font-barlow)", fontWeight: 800, fontSize: "clamp(1.8rem, 3vw, 2.6rem)", textTransform: "uppercase", color: "#fff", marginBottom: 16 }}>
            Have a Similar Project?
          </h2>
          <p style={{ color: "var(--muted-2)", maxWidth: 440, margin: "0 auto 32px", lineHeight: 1.7 }}>
            Send us your scope or drawings — we&apos;ll put together a detailed quote and timeline.
          </p>
          <Link href="/contact" className="btn-primary">Request a Quote <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
