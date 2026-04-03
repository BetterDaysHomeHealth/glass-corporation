"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";

const serviceOptions = [
  "Storefronts",
  "Curtain Walls",
  "Glass Walls / Herculite",
  "Wall Mirrors",
  "Multiple / Not sure",
];

const projectTypes = [
  "New Construction",
  "Renovation / Fit-out",
  "Replacement",
  "Other",
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // In production: submit to API route / email service
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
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
          <p style={{ fontSize: "0.75rem", letterSpacing: "0.12em", color: "var(--accent)", textTransform: "uppercase", fontWeight: 600, marginBottom: 16 }}>
            Contact Us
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
            Request a Quote
          </h1>
          <p style={{ color: "var(--muted-2)", fontSize: "1.05rem", maxWidth: 520, lineHeight: 1.7 }}>
            Send us your project details — plans, scope, or a description — and we&apos;ll review it and get back to you within one business day.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.8fr", gap: 64, alignItems: "start" }}>
            {/* Left — contact info */}
            <div>
              <h2
                style={{
                  fontFamily: "var(--font-barlow)",
                  fontWeight: 800,
                  fontSize: "1.5rem",
                  textTransform: "uppercase",
                  color: "#fff",
                  marginBottom: 32,
                  letterSpacing: "0.04em",
                }}
              >
                Get in Touch
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: 24, marginBottom: 40 }}>
                <div style={{ display: "flex", gap: 16 }}>
                  <div className="icon-wrap" style={{ flexShrink: 0 }}>
                    <Phone size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: "0.72rem", color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Phone</div>
                    <a href="tel:7576254464" style={{ color: "var(--text)", fontWeight: 600, fontSize: "1rem" }}>
                      (757) 625-4464
                    </a>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 16 }}>
                  <div className="icon-wrap" style={{ flexShrink: 0 }}>
                    <Mail size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: "0.72rem", color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Email</div>
                    <a href="mailto:info@glasscorporation.com" style={{ color: "var(--text)", fontWeight: 600, fontSize: "0.95rem" }}>
                      info@glasscorporation.com
                    </a>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 16 }}>
                  <div className="icon-wrap" style={{ flexShrink: 0 }}>
                    <MapPin size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: "0.72rem", color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Address</div>
                    <div style={{ color: "var(--text)", fontWeight: 500, lineHeight: 1.6 }}>
                      601 E. 20th Street<br />
                      Norfolk, VA 23504
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 16 }}>
                  <div className="icon-wrap" style={{ flexShrink: 0 }}>
                    <Clock size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: "0.72rem", color: "var(--muted)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>Hours</div>
                    <div style={{ color: "var(--text)", fontWeight: 500, lineHeight: 1.7 }}>
                      Monday – Friday<br />
                      7:00 AM – 5:00 PM EST
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--border-2)",
                  borderRadius: 10,
                  padding: "20px 20px",
                }}
              >
                <h3
                  style={{
                    fontFamily: "var(--font-barlow)",
                    fontWeight: 700,
                    fontSize: "0.75rem",
                    color: "var(--accent)",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    marginBottom: 14,
                  }}
                >
                  Service Area
                </h3>
                <ul style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {[
                    "Hampton Roads, VA",
                    "Richmond, VA",
                    "Charlottesville, VA",
                    "Roanoke, VA",
                    "Raleigh-Durham, NC",
                    "Charlotte, NC",
                    "Greensboro, NC",
                  ].map((c) => (
                    <li key={c} style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--muted)", fontSize: "0.82rem" }}>
                      <CheckCircle size={11} color="var(--accent)" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right — form */}
            <div>
              {submitted ? (
                <div
                  style={{
                    background: "var(--surface)",
                    border: "1px solid rgba(56,189,248,0.2)",
                    borderRadius: 12,
                    padding: "60px 40px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      background: "rgba(56,189,248,0.1)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 20px",
                    }}
                  >
                    <CheckCircle size={28} color="var(--accent)" />
                  </div>
                  <h2
                    style={{
                      fontFamily: "var(--font-barlow)",
                      fontWeight: 800,
                      fontSize: "1.8rem",
                      textTransform: "uppercase",
                      color: "#fff",
                      marginBottom: 12,
                    }}
                  >
                    Message Received
                  </h2>
                  <p style={{ color: "var(--muted-2)", lineHeight: 1.7, maxWidth: 360, margin: "0 auto" }}>
                    Thanks for reaching out. We&apos;ll review your project details and get back to you within one business day.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  style={{
                    background: "var(--surface)",
                    border: "1px solid var(--border-2)",
                    borderRadius: 12,
                    padding: "36px 36px",
                  }}
                >
                  <h2
                    style={{
                      fontFamily: "var(--font-barlow)",
                      fontWeight: 800,
                      fontSize: "1.3rem",
                      textTransform: "uppercase",
                      color: "#fff",
                      marginBottom: 28,
                      letterSpacing: "0.04em",
                    }}
                  >
                    Project Inquiry
                  </h2>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                    <Field label="First Name" name="firstName" placeholder="John" required />
                    <Field label="Last Name" name="lastName" placeholder="Smith" required />
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                    <Field label="Email Address" name="email" type="email" placeholder="john@company.com" required />
                    <Field label="Phone Number" name="phone" type="tel" placeholder="(757) 555-0100" />
                  </div>

                  <Field label="Company / Organization" name="company" placeholder="ABC General Contractors" style={{ marginBottom: 16 }} />

                  <div style={{ marginBottom: 16 }}>
                    <label style={labelStyle}>Service Needed</label>
                    <select name="service" style={{ ...inputStyle, appearance: "none" }}>
                      <option value="">Select a service…</option>
                      {serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                    <div>
                      <label style={labelStyle}>Project Type</label>
                      <select name="projectType" style={{ ...inputStyle, appearance: "none" }}>
                        <option value="">Select…</option>
                        {projectTypes.map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                    <Field label="Project Location (City, State)" name="location" placeholder="Norfolk, VA" />
                  </div>

                  <Field label="Approximate Project Size / Scope" name="size" placeholder="e.g. 4 storefronts, 8,000 sq ft, 10-story building" style={{ marginBottom: 16 }} />

                  <div style={{ marginBottom: 24 }}>
                    <label style={labelStyle}>Project Description</label>
                    <textarea
                      name="description"
                      rows={4}
                      placeholder="Describe the scope, any special requirements, timeline, or anything else we should know…"
                      style={{ ...inputStyle, resize: "vertical" }}
                    />
                  </div>

                  <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                    Send Inquiry <Send size={15} />
                  </button>

                  <p style={{ color: "var(--muted)", fontSize: "0.75rem", textAlign: "center", marginTop: 16, lineHeight: 1.6 }}>
                    We respond to all inquiries within one business day. If your project is time-sensitive, call us directly at (757) 625-4464.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "0.75rem",
  fontWeight: 600,
  color: "var(--muted-2)",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  marginBottom: 8,
};

const inputStyle: React.CSSProperties = {
  display: "block",
  width: "100%",
  background: "var(--surface-2)",
  border: "1px solid var(--border-2)",
  borderRadius: 7,
  padding: "12px 14px",
  fontSize: "0.9rem",
  color: "var(--text)",
  outline: "none",
  transition: "border-color 0.2s",
  boxSizing: "border-box",
};

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
  style,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div style={style}>
      <label htmlFor={name} style={labelStyle}>{label}{required && <span style={{ color: "var(--accent)", marginLeft: 3 }}>*</span>}</label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        style={inputStyle}
        onFocus={(e) => (e.currentTarget.style.borderColor = "rgba(56,189,248,0.4)")}
        onBlur={(e) => (e.currentTarget.style.borderColor = "var(--border-2)")}
      />
    </div>
  );
}
