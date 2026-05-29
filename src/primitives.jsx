/* Portfolio — primitives (Nocturne design system) */
const { useState, useEffect, useRef, useMemo } = React;

/* -----------------------------------------------------------
   Icon set — hand-picked Lucide-style 1.5px-stroke SVGs
   ----------------------------------------------------------- */
const Icon = ({ name, size = 20, stroke = 1.5, className = "", style = {} }) => {
  const paths = {
    arrowRight:    <><path d="M5 12h14"/><path d="m13 5 7 7-7 7"/></>,
    arrowUpRight:  <><path d="M7 17 17 7"/><path d="M7 7h10v10"/></>,
    arrowDown:     <><path d="M12 5v14"/><path d="m5 12 7 7 7-7"/></>,
    check:         <path d="M5 12l5 5L20 7"/>,
    play:          <path d="M6 4v16l14-8z" fill="currentColor" stroke="none"/>,
    spark:         <><path d="M12 3v6M12 15v6M3 12h6M15 12h6M6 6l4 4M14 14l4 4M6 18l4-4M14 10l4-4"/></>,
    layers:        <><path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></>,
    motion:        <><path d="M3 12h4l3-8 4 16 3-8h4"/></>,
    cube:          <><path d="M12 2 3 7v10l9 5 9-5V7l-9-5z"/><path d="M3 7l9 5 9-5"/><path d="M12 12v10"/></>,
    palette:       <><circle cx="12" cy="12" r="9"/><circle cx="7.5" cy="10.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="7.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="16.5" cy="10.5" r="1.2" fill="currentColor" stroke="none"/><path d="M12 21a3 3 0 0 1 0-6 3 3 0 0 0 3-3"/></>,
    film:          <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 3v18M17 3v18M3 12h18M3 7.5h4M17 7.5h4M3 16.5h4M17 16.5h4"/></>,
    frame:         <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/></>,
    monitor:       <><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></>,
    mail:          <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    twitter:       <path d="M22 5.8a8.5 8.5 0 0 1-2.4.7 4.2 4.2 0 0 0 1.8-2.3 8.4 8.4 0 0 1-2.7 1A4.2 4.2 0 0 0 11.5 9 12 12 0 0 1 3 4.3a4.2 4.2 0 0 0 1.3 5.6 4.2 4.2 0 0 1-1.9-.5v.1A4.2 4.2 0 0 0 5.8 13a4.2 4.2 0 0 1-1.9.1 4.2 4.2 0 0 0 4 2.9A8.5 8.5 0 0 1 2 17.7 12 12 0 0 0 8.5 19.6c7.8 0 12-6.4 12-12v-.5A8.4 8.4 0 0 0 22 5.8z" fill="currentColor" stroke="none"/>,
    instagram:     <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/></>,
    linkedin:      <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7M8 7.5v.01M12 17v-5a2 2 0 0 1 4 0v5M12 12v5"/></>,
    behance:       <><path d="M3 5h5.5a2.5 2.5 0 0 1 0 5H3zM3 10h6a2.5 2.5 0 0 1 0 5H3zM3 5v10M14 12h7M14 12a3.5 3.5 0 0 1 7 0M14 12a3.5 3.5 0 0 0 6 2.5M16 6h4"/></>,
    github:        <path d="M12 2A10 10 0 0 0 9 21.7v-2.5c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.4-1.1.6-1.4-2.2-.2-4.5-1.1-4.5-5 0-1.1.4-2 1-2.7-.1-.3-.5-1.3.1-2.7 0 0 .9-.3 2.8 1a9.6 9.6 0 0 1 5 0c2-1.3 2.8-1 2.8-1 .6 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.8-4.5 5 .4.3.7.9.7 1.8v2.7A10 10 0 0 0 12 2z" fill="currentColor" stroke="none"/>,
    dot:           <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none"/>,
    plus:          <><path d="M12 5v14M5 12h14"/></>,
    grid:          <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
         stroke="currentColor" strokeWidth={stroke}
         strokeLinecap="round" strokeLinejoin="round"
         className={className} style={style}>
      {paths[name] || null}
    </svg>
  );
};

/* -----------------------------------------------------------
   Button
   ----------------------------------------------------------- */
const Button = ({ variant = "primary", size = "md", icon, iconRight, children, href, ...props }) => {
  const sizes = {
    sm: { padding: "8px 14px", fontSize: 13, borderRadius: 10 },
    md: { padding: "12px 20px", fontSize: 14, borderRadius: 12 },
    lg: { padding: "16px 26px", fontSize: 15, borderRadius: 14 },
  };
  const variants = {
    primary:   { background: "var(--accent)", color: "#fff", border: "1px solid var(--accent)" },
    secondary: { background: "var(--surface-2)", color: "var(--fg1)", border: "1px solid var(--hairline-strong)" },
    ghost:     { background: "transparent", color: "var(--fg2)", border: "1px solid transparent" },
    outline:   { background: "transparent", color: "var(--fg1)", border: "1px solid var(--hairline-strong)" },
  };
  const style = {
    ...sizes[size], ...variants[variant],
    fontFamily: "var(--font-body)", fontWeight: 400,
    cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 10,
    transition: "background 160ms var(--ease-out), border-color 160ms var(--ease-out), color 160ms var(--ease-out), transform 120ms var(--ease-out)",
    textDecoration: "none", whiteSpace: "nowrap",
    ...(props.style || {}),
  };
  const inner = (
    <>
      {icon && <Icon name={icon} size={size === "lg" ? 18 : 16}/>}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} size={size === "lg" ? 18 : 16}/>}
    </>
  );
  if (href) {
    return <a href={href} {...props} className={`btn btn-${variant} ${props.className || ""}`} style={style}>{inner}</a>;
  }
  return <button {...props} className={`btn btn-${variant} ${props.className || ""}`} style={style}>{inner}</button>;
};

/* -----------------------------------------------------------
   Tag / Eyebrow / Section
   ----------------------------------------------------------- */
const Tag = ({ children, accent, dot }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 6,
    padding: "5px 10px", borderRadius: 999,
    background: accent ? "var(--accent-soft)" : "var(--surface-2)",
    color: accent ? "#62B7FF" : "var(--fg2)",
    fontFamily: "var(--font-body)", fontSize: 12, lineHeight: 1,
    border: accent ? "1px solid rgba(0,149,255,0.18)" : "1px solid var(--hairline-strong)",
  }}>
    {dot && <span style={{width:5, height:5, borderRadius:999, background:"currentColor"}}/>}
    {children}
  </span>
);

const Eyebrow = ({ children, accent }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", gap: 10,
    fontFamily: "var(--font-body)", fontSize: 12,
    color: accent ? "var(--accent)" : "var(--fg3)",
    letterSpacing: "0.18em", textTransform: "uppercase",
  }}>
    <span style={{width: 18, height: 1, background: "currentColor", opacity: 0.6}}/>
    {children}
  </span>
);

const SectionHeader = ({ eyebrow, title, lead, align = "left", id }) => (
  <header id={id} style={{
    display: "flex", flexDirection: "column", gap: 20,
    alignItems: align === "center" ? "center" : "flex-start",
    textAlign: align === "center" ? "center" : "left",
    maxWidth: align === "center" ? 720 : 880,
    margin: align === "center" ? "0 auto" : undefined,
  }}>
    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
    <h2 style={{
      fontSize: "clamp(32px, 4.4vw, 56px)",
      lineHeight: 1.05, letterSpacing: "-0.02em",
      fontWeight: 600, color: "var(--fg1)",
    }}>{title}</h2>
    {lead && <p style={{ color: "var(--fg2)", fontSize: "var(--fs-18)", maxWidth: 560 }}>{lead}</p>}
  </header>
);

/* -----------------------------------------------------------
   LogoMark — interlocking circles
   ----------------------------------------------------------- */
const LogoMark = ({ size = 28 }) => (
  <div style={{ position: "relative", width: size, height: size, flex: "none" }}>
    <div style={{ position: "absolute", left: 0, top: size * 0.12, width: size * 0.76, height: size * 0.76, border: "1.5px solid var(--fg1)", borderRadius: 999 }} />
    <div style={{ position: "absolute", left: size * 0.24, top: size * 0.12, width: size * 0.76, height: size * 0.76, background: "var(--accent)", borderRadius: 999, mixBlendMode: "screen", opacity: 0.85 }} />
  </div>
);

/* -----------------------------------------------------------
   In-view reveal — fades children up on scroll
   ----------------------------------------------------------- */
const Reveal = ({ children, delay = 0, as: As = "div", style = {}, ...rest }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <As ref={ref} {...rest} style={{
      ...style,
      opacity: shown ? 1 : 0,
      transform: shown ? "translateY(0px)" : "translateY(14px)",
      transition: `opacity 600ms var(--ease-out) ${delay}ms, transform 600ms var(--ease-out) ${delay}ms`,
      willChange: "opacity, transform",
    }}>{children}</As>
  );
};

/* Hover-aware container: passes hovered state to children render fn */
const Hover = ({ children, style = {}, ...rest }) => {
  const [h, setH] = useState(false);
  return (
    <div {...rest}
      onMouseEnter={() => setH(true)} onMouseLeave={() => setH(false)}
      style={style}>
      {typeof children === "function" ? children(h) : children}
    </div>
  );
};

Object.assign(window, { Icon, Button, Tag, Eyebrow, SectionHeader, LogoMark, Reveal, Hover });
