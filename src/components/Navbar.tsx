"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { ChevronDown, Menu, X, Phone } from "lucide-react";

const services = [
  { label: "Storefronts",       href: "/services/storefronts" },
  { label: "Curtain Walls",     href: "/services/curtain-walls" },
  { label: "Glass Walls",       href: "/services/glass-walls" },
  { label: "Wall Mirrors",      href: "/services/mirrors" },
];

const links = [
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About",    href: "/about" },
  { label: "Contact",  href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: "background 0.3s, border-color 0.3s, box-shadow 0.3s",
          background: scrolled
            ? "rgba(7, 9, 26, 0.95)"
            : "linear-gradient(180deg, rgba(7,9,26,0.8) 0%, transparent 100%)",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(56,189,248,0.08)" : "1px solid transparent",
          boxShadow: scrolled ? "0 4px 24px rgba(0,0,0,0.3)" : "none",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 72,
          }}
        >
          {/* Logo */}
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 38,
                height: 38,
                background: "linear-gradient(135deg, #38BDF8, #0EA5E9)",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-barlow)",
                fontWeight: 800,
                fontSize: "1.1rem",
                color: "#07091A",
                letterSpacing: "-0.03em",
                flexShrink: 0,
              }}
            >
              GC
            </div>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-barlow)",
                  fontWeight: 800,
                  fontSize: "1.15rem",
                  color: "#fff",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  lineHeight: 1.1,
                }}
              >
                Glass Corporation
              </div>
              <div style={{ fontSize: "0.65rem", color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                Est. 1964 · Norfolk, VA
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav style={{ display: "flex", alignItems: "center", gap: 4 }} className="hidden-mobile">
            {links.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.label}
                  style={{ position: "relative" }}
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 4,
                      padding: "8px 14px",
                      fontSize: "0.875rem",
                      fontWeight: 500,
                      color: isActive("/services") ? "var(--accent)" : "var(--muted-2)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      transition: "color 0.2s",
                      letterSpacing: "0.01em",
                    }}
                  >
                    {link.label}
                    <ChevronDown size={14} />
                  </button>

                  {/* Dropdown */}
                  <div
                    style={{
                      position: "absolute",
                      top: "calc(100% + 8px)",
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: 220,
                      background: "rgba(13, 18, 32, 0.98)",
                      backdropFilter: "blur(20px)",
                      border: "1px solid rgba(56,189,248,0.15)",
                      borderRadius: 10,
                      padding: "8px 0",
                      boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
                      opacity: servicesOpen ? 1 : 0,
                      pointerEvents: servicesOpen ? "auto" : "none",
                      transition: "opacity 0.2s",
                    }}
                  >
                    {services.map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        style={{
                          display: "block",
                          padding: "10px 20px",
                          fontSize: "0.875rem",
                          color: pathname === s.href ? "var(--accent)" : "var(--muted-2)",
                          transition: "color 0.2s, background 0.2s",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = "var(--text)";
                          e.currentTarget.style.background = "rgba(56,189,248,0.06)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.color =
                            pathname === s.href ? "var(--accent)" : "var(--muted-2)";
                          e.currentTarget.style.background = "transparent";
                        }}
                      >
                        {s.label}
                      </Link>
                    ))}
                    <div style={{ height: 1, margin: "8px 0", background: "rgba(56,189,248,0.08)" }} />
                    <Link
                      href="/services"
                      style={{ display: "block", padding: "10px 20px", fontSize: "0.8rem", color: "var(--accent)", letterSpacing: "0.04em" }}
                    >
                      All Services →
                    </Link>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  style={{
                    padding: "8px 14px",
                    fontSize: "0.875rem",
                    fontWeight: 500,
                    color: isActive(link.href) ? "var(--accent)" : "var(--muted-2)",
                    transition: "color 0.2s",
                    letterSpacing: "0.01em",
                  }}
                >
                  {link.label}
                </Link>
              )
            )}

            <div style={{ marginLeft: 8, display: "flex", alignItems: "center", gap: 8 }}>
              <a
                href="tel:7576254464"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "7px 14px",
                  fontSize: "0.8rem",
                  color: "var(--muted-2)",
                  borderRadius: 6,
                  border: "1px solid rgba(255,255,255,0.06)",
                  letterSpacing: "0.02em",
                }}
              >
                <Phone size={13} />
                (757) 625-4464
              </a>
              <Link href="/contact" className="btn-primary" style={{ padding: "9px 20px", fontSize: "0.8rem" }}>
                Get a Quote
              </Link>
            </div>
          </nav>

          {/* Mobile burger */}
          <button
            className="mobile-only"
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{ background: "none", border: "none", color: "var(--text)", cursor: "pointer", padding: 8 }}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="mobile-only"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 40,
            background: "rgba(7, 9, 26, 0.98)",
            backdropFilter: "blur(20px)",
            display: "flex",
            flexDirection: "column",
            paddingTop: 90,
            paddingLeft: 28,
            paddingRight: 28,
          }}
        >
          {links.map((link) => (
            <div key={link.label}>
              <Link
                href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  display: "block",
                  padding: "18px 0",
                  fontSize: "1.5rem",
                  fontFamily: "var(--font-barlow)",
                  fontWeight: 700,
                  color: isActive(link.href) ? "var(--accent)" : "var(--text)",
                  borderBottom: "1px solid rgba(255,255,255,0.06)",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}
              >
                {link.label}
              </Link>
              {link.hasDropdown && (
                <div style={{ paddingLeft: 12, paddingBottom: 8 }}>
                  {services.map((s) => (
                    <Link
                      key={s.href}
                      href={s.href}
                      onClick={() => setMobileOpen(false)}
                      style={{
                        display: "block",
                        padding: "10px 0",
                        fontSize: "0.95rem",
                        color: "var(--muted-2)",
                      }}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div style={{ marginTop: 32, display: "flex", flexDirection: "column", gap: 12 }}>
            <a href="tel:7576254464" className="btn-outline" style={{ justifyContent: "center" }}>
              <Phone size={16} /> (757) 625-4464
            </a>
            <Link href="/contact" className="btn-primary" onClick={() => setMobileOpen(false)} style={{ justifyContent: "center" }}>
              Get a Quote
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .hidden-mobile { display: flex !important; }
          .mobile-only   { display: none !important; }
        }
        @media (max-width: 767px) {
          .hidden-mobile { display: none !important; }
          .mobile-only   { display: flex !important; }
        }
      `}</style>
    </>
  );
}
