/* Portfolio — sections (Hero, Sobre Mí, Proyectos, Herramientas, Contacto) */

const SECTION_PAD = "clamp(80px, 12vw, 160px)";
const CONTAINER = {
  maxWidth: 1280,
  margin: "0 auto",
  padding: "0 clamp(24px, 5vw, 48px)",
};

/* =================================================================
   NAV
   ================================================================= */
const Nav = ({ active }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const items = [
    ["Sobre mí", "#sobre-mi"],
    ["Proyectos", "#proyectos"],
    ["Herramientas", "#herramientas"],
    ["Contacto", "#contacto"],
  ];

  return (
    <React.Fragment>
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: 72,
          background: scrolled || open ? "rgba(22,22,22,0.78)" : "transparent",
          backdropFilter:
            scrolled || open ? "blur(20px) saturate(140%)" : "none",
          WebkitBackdropFilter:
            scrolled || open ? "blur(20px) saturate(140%)" : "none",
          borderBottom:
            scrolled || open
              ? "1px solid var(--hairline)"
              : "1px solid transparent",
          transition:
            "background 240ms var(--ease-out), border-color 240ms var(--ease-out), backdrop-filter 240ms var(--ease-out)",
        }}
      >
        <div
          style={{
            ...CONTAINER,
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <a
            href="#top"
            onClick={() => setOpen(false)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              minWidth: 0,
              fontFamily: "var(--font-display)",
              fontSize: 16,
              fontWeight: 600,
              color: "var(--fg1)",
              letterSpacing: "-0.01em",
            }}
          >
            <LogoMark size={24} />
            <span>Diego Jimenez</span>
            <span
              className="nav-tag"
              style={{
                fontFamily: "var(--font-body)",
                fontWeight: 400,
                fontSize: 12,
                color: "var(--fg3)",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                paddingLeft: 12,
                marginLeft: 4,
                borderLeft: "1px solid var(--hairline-strong)",
                whiteSpace: "nowrap",
              }}
            >
              PORTFOLIO · 2026
            </span>
          </a>

          <nav
            style={{ display: "flex", alignItems: "center", gap: 4 }}
            className="nav-links"
          >
            {items.map(([label, href]) => (
              <a
                key={href}
                href={href}
                style={{
                  color: "var(--fg2)",
                  fontFamily: "var(--font-body)",
                  fontSize: 14,
                  padding: "8px 14px",
                  borderRadius: 10,
                  transition:
                    "color 160ms var(--ease-out), background 160ms var(--ease-out)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "var(--fg1)";
                  e.currentTarget.style.background = "var(--surface-2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "var(--fg2)";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* hamburger — only visible < 980 */}
          <button
            className="nav-burger"
            aria-label="Menú"
            onClick={() => setOpen((o) => !o)}
            style={{
              display: "none",
              width: 40,
              height: 40,
              borderRadius: 10,
              background: "var(--surface-2)",
              border: "1px solid var(--hairline-strong)",
              color: "var(--fg1)",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              padding: 0,
              transition: "background 160ms var(--ease-out)",
            }}
          >
            <div style={{ position: "relative", width: 16, height: 12 }}>
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  height: 1.5,
                  borderRadius: 2,
                  background: "var(--fg1)",
                  top: open ? 5 : 0,
                  transform: open ? "rotate(45deg)" : "none",
                  transition: "all 240ms var(--ease-out)",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  height: 1.5,
                  borderRadius: 2,
                  background: "var(--fg1)",
                  top: 5,
                  opacity: open ? 0 : 1,
                  transition: "opacity 160ms var(--ease-out)",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  height: 1.5,
                  borderRadius: 2,
                  background: "var(--fg1)",
                  top: open ? 5 : 10,
                  transform: open ? "rotate(-45deg)" : "none",
                  transition: "all 240ms var(--ease-out)",
                }}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Mobile overlay menu */}
      <div
        className="nav-overlay"
        style={{
          position: "fixed",
          top: 72,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 49,
          background: "rgba(22,22,22,0.96)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "auto" : "none",
          transition: "opacity 240ms var(--ease-out)",
          display: "none",
          flexDirection: "column",
          padding: "32px 24px 48px",
        }}
      >
        <nav style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {items.map(([label, href], i) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "20px 4px",
                borderBottom: "1px solid var(--hairline)",
                color: "var(--fg1)",
                fontFamily: "var(--font-display)",
                fontSize: 28,
                fontWeight: 600,
                letterSpacing: "-0.02em",
                transform: open ? "translateY(0)" : "translateY(12px)",
                opacity: open ? 1 : 0,
                transition: `transform 360ms var(--ease-out) ${i * 50 + 80}ms, opacity 360ms var(--ease-out) ${i * 50 + 80}ms`,
              }}
            >
              <span>{label}</span>
              <span
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 12,
                  color: "var(--fg3)",
                  letterSpacing: "0.14em",
                }}
              >
                0{i + 1}
              </span>
            </a>
          ))}
        </nav>
        <div
          style={{
            marginTop: "auto",
            paddingTop: 32,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <Button
            href="mailto:dfjimeneza03@gmail.com"
            variant="primary"
            size="lg"
            icon="mail"
            iconRight="arrowUpRight"
          >
            dfjimeneza03@gmail.com
          </Button>
          <div
            style={{
              display: "flex",
              gap: 16,
              color: "var(--fg3)",
              fontSize: 12,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
            }}
          >
            <span
              style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
            >
              <Icon name="dot" size={8} style={{ color: "var(--success)" }} />{" "}
              Disponible 2025
            </span>
            <span>· Madrid</span>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

/* =================================================================
   HERO
   ================================================================= */
const Hero = () => {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const h = (e) =>
      setMouse({
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      });
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, []);

  return (
    <section
      id="top"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        paddingTop: 120,
        paddingBottom: "clamp(48px, 8vh, 96px)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          right: "-20%",
          bottom: "-10%",
          width: "50vw",
          height: "50vw",
          maxWidth: 700,
          maxHeight: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(closest-side, rgba(255,140,60,0.10), transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />
      {/* subtle grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse at 50% 60%, black, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 60%, black, transparent 75%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ ...CONTAINER, position: "relative", zIndex: 2 }}>
        {/* status row */}
        <Reveal delay={50}>
          <div
            className="hero-status"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginBottom: 40,
              flexWrap: "wrap",
            }}
          >
            <Tag accent dot>
              Disponible para nuevos proyectos{" "}
            </Tag>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: "var(--fg3)",
                fontSize: 13,
              }}
            >
              <Icon name="dot" size={8} style={{ color: "var(--success)" }} />
              Colombia
            </span>
          </div>
        </Reveal>

        {/* name + display */}
        <Reveal delay={120}>
          <div
            className="hero-intro"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr minmax(0, 320px)",
              gap: "clamp(32px, 6vw, 64px)",
              alignItems: "center",
              marginBottom: 40,
            }}
          >
            <h1
              className="hero-display"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(56px, 10vw, 160px)",
                lineHeight: 0.9,
                fontWeight: 700,
                color: "var(--fg1)",
                margin: 0,
                letterSpacing: "-3px",
                textWrap: "balance",
              }}
            >
              Diego
              <br />
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "baseline",
                  gap: "clamp(12px, 1.5vw, 28px)",
                  letterSpacing: "-3px",
                }}
              >
                Jimenez
              </span>
            </h1>

            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "1 / 1",
                borderRadius: "50%",
                overflow: "hidden",
                display: "grid",
                placeItems: "center",
                boxShadow:
                  "0 0 0 0 rgba(0,149,255,0.12), 0 0 80px rgba(0,149,255,0.24)",
                background: "transparent",
              }}
            >
              <img
                src="images/DiegoJimenez.png"
                alt="Diego Jimenez"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>
          </div>
        </Reveal>

        {/* meta row beneath name */}
        <Reveal delay={260}>
          <div
            style={{
              marginTop: 40,
              display: "grid",
              gridTemplateColumns: "minmax(220px, 1fr) minmax(0, 1.8fr) auto",
              gap: "clamp(24px, 5vw, 64px)",
              alignItems: "end",
              borderTop: "1px solid var(--hairline)",
              paddingTop: 28,
            }}
            className="hero-meta"
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <Eyebrow>Rol</Eyebrow>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 22,
                  fontWeight: 600,
                  color: "var(--fg1)",
                  letterSpacing: "-0.01em",
                }}
              >
                Diseñador Gráfico
                <br />
                Multimedia
              </span>
            </div>

            <p
              style={{
                color: "var(--fg2)",
                fontSize: "clamp(16px, 1.4vw, 19px)",
                lineHeight: 1.55,
                maxWidth: 540,
                fontFamily: "var(--font-body)",
                fontWeight: 300,
              }}
            >
              Desarrollo piezas y experiencias visuales que conectan estrategia,
              creatividad y comunicación. Brand designe, motion graphics, UX/UI,
              contenido audiovisual y diseño digital para marcas y campañas.
            </p>

            <div
              className="hero-ctas"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                alignItems: "flex-start",
              }}
            >
              <Button
                href="#proyectos"
                variant="primary"
                size="lg"
                iconRight="arrowRight"
              >
                Ver proyectos
              </Button>
              <a
                href="#contacto"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: 13,
                  color: "var(--fg3)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <Icon name="mail" size={14} /> dfjimeneza03@gmail.com
              </a>
            </div>
          </div>
        </Reveal>

        {/* scroll cue */}
        <Reveal delay={420}>
          <div
            style={{
              marginTop: 56,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              color: "var(--fg3)",
              fontFamily: "var(--font-body)",
              fontSize: 11,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
            }}
          >
            <span>Scroll · explora el trabajo</span>
            <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  width: 1,
                  height: 32,
                  background: "var(--fg3)",
                  display: "inline-block",
                  animation: "heroScroll 2.4s var(--ease-inout) infinite",
                }}
              />
              <span>2025 — capítulo 04</span>
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/* =================================================================
   SOBRE MÍ
   ================================================================= */
const SobreMi = () => {
  const skills = [
    {
      icon: "palette",
      label: "Diseño Gráfico",
      copy: "Identidad y piezas visuales diseñadas para fortalecer marcas, campañas y contenido digital en redes sociales.",
    },
    {
      icon: "motion",
      label: "Motion Graphics",
      copy: "Movimiento, ritmo y narrativa visual aplicados a campañas y contenido digital de alto impacto.",
    },
    {
      icon: "film",
      label: "Producción Audiovisual",
      copy: "Dirección, edición y color para piezas de marca, video corporativo y campañas.",
    },
    {
      icon: "monitor",
      label: "UX / UI Design",
      copy: "Diseño de producto centrado en flujos claros y jerarquía sólida.",
    },
    {
      icon: "cube",
      label: "3D & Realtime",
      copy: "Modelado, look-dev y escenas web interactivas con Blender, Maya y Three.js.",
    },
    {
      icon: "spark",
      label: "Inteligencia Artificial",
      copy: "Implementación en flujos creativos, automatización, generación visual y optimización de procesos digitales.",
    },
  ];

  return (
    <section
      id="sobre-mi"
      style={{ position: "relative", padding: `${SECTION_PAD} 0` }}
    >
      <div style={CONTAINER}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 5fr) minmax(0, 7fr)",
            gap: "clamp(40px, 8vw, 120px)",
            alignItems: "start",
          }}
          className="grid-12-cols"
        >
          {/* left column — about copy */}
          <div
            className="sticky-col"
            style={{
              position: "sticky",
              top: 100,
              display: "flex",
              flexDirection: "column",
              gap: 32,
            }}
          >
            <Reveal>
              <Eyebrow>(01) — Sobre mí</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h2
                className="section-h1"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: "clamp(36px, 4.4vw, 64px)",
                  lineHeight: 1.0,
                  letterSpacing: "-0.025em",
                  color: "var(--fg1)",
                }}
              >
                Conceptualizo con criterio,
                <br />
                <span style={{ color: "var(--fg3)" }}>construyo con</span>{" "}
                precisión.
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 16 }}
              >
                <p
                  style={{
                    color: "var(--fg2)",
                    fontSize: 17,
                    lineHeight: 1.65,
                    fontWeight: 300,
                  }}
                >
                  Soy un diseñador multidisciplinario enfocado en branding,
                  contenido digital, motion graphics y experiencias visuales.
                  Desarrollo piezas gráficas y audiovisuales para marcas,
                  campañas y entornos digitales que buscan comunicar con
                  claridad y generar impacto visual.
                </p>
                <p
                  style={{
                    color: "var(--fg2)",
                    fontSize: 17,
                    lineHeight: 1.65,
                    fontWeight: 300,
                  }}
                >
                  Mi enfoque combina criterio visual, atención al detalle y
                  adaptación constante a nuevas herramientas y procesos
                  creativos, integrando diseño, movimiento y tecnología en cada
                  proyecto.
                </p>
              </div>
            </Reveal>
            <Reveal delay={240}>
              <div
                className="stats-row"
                style={{ display: "none" }}
                data-comment-anchor="0339cfde17-div-363-15"
              />
            </Reveal>
          </div>

          {/* right column — skill grid */}
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}
            className="skills-grid"
          >
            {skills.map((s, i) => (
              <Reveal key={s.label} delay={100 + i * 60}>
                <Hover>
                  {(h) => (
                    <div
                      style={{
                        padding: 24,
                        background: h ? "var(--surface-2)" : "var(--surface)",
                        border: "1px solid var(--hairline)",
                        borderRadius: 16,
                        minHeight: 200,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        gap: 32,
                        transition:
                          "background 200ms var(--ease-out), border-color 200ms var(--ease-out)",
                      }}
                    >
                      <div
                        style={{
                          width: 40,
                          height: 40,
                          borderRadius: 10,
                          background: h
                            ? "var(--accent-soft)"
                            : "var(--surface-2)",
                          border: "1px solid var(--hairline-strong)",
                          display: "grid",
                          placeItems: "center",
                          color: h ? "var(--accent)" : "var(--fg2)",
                          transition: "all 200ms var(--ease-out)",
                        }}
                      >
                        <Icon name={s.icon} size={20} />
                      </div>
                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: 8,
                        }}
                      >
                        <h3
                          style={{
                            fontFamily: "var(--font-display)",
                            fontSize: 18,
                            fontWeight: 600,
                            letterSpacing: "-0.01em",
                            color: "var(--fg1)",
                          }}
                        >
                          {s.label}
                        </h3>
                        <p
                          style={{
                            color: "var(--fg3)",
                            fontSize: 13,
                            lineHeight: 1.6,
                          }}
                        >
                          {s.copy}
                        </p>
                      </div>
                    </div>
                  )}
                </Hover>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

/* =================================================================
   HERRAMIENTAS
   ================================================================= */
const TOOLS = [
  { name: "Photoshop", cat: "Diseño", glyph: "Ps", color: "#2A6CB0" },
  { name: "Illustrator", cat: "Diseño", glyph: "Ai", color: "#D88231" },
  { name: "Figma", cat: "UX / UI", glyph: "Fi", color: "#7C5BFF" },
  { name: "After Effects", cat: "Motion", glyph: "Ae", color: "#7C5BFF" },
  { name: "Premiere Pro", cat: "Audiovisual", glyph: "Pr", color: "#7C5BFF" },
  {
    name: "DaVinci Resolve",
    cat: "Audiovisual",
    glyph: "Dv",
    color: "#C03A3A",
  },
  { name: "Blender", cat: "3D", glyph: "Bl", color: "#E08737" },
  { name: "Autodesk Maya", cat: "3D", glyph: "Mz", color: "#1F8A5B" },
  { name: "Three.js", cat: "3D · Web", glyph: "T3", color: "#62B7FF" },
];

const Herramientas = () => {
  const [activeIdx, setActiveIdx] = useState(null);
  return (
    <section
      id="herramientas"
      style={{
        position: "relative",
        padding: `${SECTION_PAD} 0`,
        borderTop: "1px solid var(--hairline)",
      }}
    >
      <div style={CONTAINER}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
            gap: 40,
            alignItems: "end",
            marginBottom: 64,
          }}
          className="grid-12-cols"
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <Reveal>
              <Eyebrow>(03) — Stack creativo</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h2
                className="section-h1"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: "clamp(36px, 4.4vw, 64px)",
                  lineHeight: 1.0,
                  letterSpacing: "-0.025em",
                  color: "var(--fg1)",
                }}
              >
                Las herramientas
                <br />
                que uso cada día.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <p
              style={{
                color: "var(--fg2)",
                fontSize: 16,
                lineHeight: 1.65,
                maxWidth: 440,
                fontWeight: 300,
              }}
            >
              Una caja de herramientas seleccionada, no exhaustiva. Cambio de
              software según el problema, pero la decisión visual siempre la
              toma la mano.
            </p>
          </Reveal>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: 1,
            background: "var(--hairline)",
            borderRadius: 20,
            overflow: "hidden",
            border: "1px solid var(--hairline)",
          }}
          className="tools-grid"
        >
          {TOOLS.map((t, i) => {
            const isActive = activeIdx === i;
            return (
              <div
                key={t.name}
                onMouseEnter={() => setActiveIdx(i)}
                onMouseLeave={() => setActiveIdx(null)}
                style={{
                  position: "relative",
                  background: isActive ? "var(--surface-2)" : "var(--surface)",
                  padding: 24,
                  minHeight: 180,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 20,
                  cursor: "default",
                  transition: "background 200ms var(--ease-out)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 10,
                      background: isActive ? t.color : "var(--surface-3)",
                      border: `1px solid ${isActive ? t.color : "var(--hairline-strong)"}`,
                      display: "grid",
                      placeItems: "center",
                      fontFamily: "var(--font-display)",
                      fontWeight: 700,
                      fontSize: 16,
                      color: "#fff",
                      letterSpacing: "-0.02em",
                      transition: "all 200ms var(--ease-out)",
                    }}
                  >
                    {t.glyph}
                  </div>
                  <span
                    style={{
                      fontSize: 10,
                      color: "var(--fg3)",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <div
                  style={{ display: "flex", flexDirection: "column", gap: 6 }}
                >
                  <h4
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: 20,
                      fontWeight: 600,
                      letterSpacing: "-0.01em",
                      color: "var(--fg1)",
                    }}
                  >
                    {t.name}
                  </h4>
                  <span
                    style={{
                      fontSize: 12,
                      color: "var(--fg3)",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    {t.cat}
                  </span>
                </div>

                {/* active indicator */}
                <div
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 2,
                    background: t.color,
                    transform: isActive ? "scaleX(1)" : "scaleX(0)",
                    transformOrigin: "left",
                    transition: "transform 360ms var(--ease-out)",
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* =================================================================
   CONTACTO
   ================================================================= */
const Contacto = () => {
  const socials = [
    {
      icon: "instagram",
      label: "Instagram",
      handle: "@mateo.rivas",
      href: "#",
    },
    { icon: "behance", label: "Behance", handle: "mateorivas", href: "#" },
    { icon: "linkedin", label: "LinkedIn", handle: "in/mateorivas", href: "#" },
    { icon: "twitter", label: "Twitter / X", handle: "@m_rivas", href: "#" },
  ];

  return (
    <section
      id="contacto"
      style={{
        position: "relative",
        padding: `${SECTION_PAD} 0 0`,
        borderTop: "1px solid var(--hairline)",
        overflow: "hidden",
      }}
    >
      {/* atmospheric glow */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "20%",
          transform: "translateX(-50%)",
          width: "80vw",
          maxWidth: 900,
          height: 500,
          background:
            "radial-gradient(closest-side, rgba(0,149,255,0.18), transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />
      <div style={{ ...CONTAINER, position: "relative", zIndex: 2 }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            textAlign: "center",
            maxWidth: 920,
            margin: "0 auto",
          }}
        >
          <Reveal>
            <Eyebrow accent>(04) — Contacto</Eyebrow>
          </Reveal>
          <Reveal delay={80}>
            <h2
              className="section-h3"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(48px, 8vw, 128px)",
                color: "var(--fg1)",
                textWrap: "balance",
                letterSpacing: "-3.2px",
                lineHeight: "1",
              }}
            >
              ¿Te gusta mi portafolio?
              <br />
              <span style={{ color: "var(--fg3)", lineHeight: "1" }}>
                Contactame
              </span>{" "}
              <span
                style={{
                  color: "var(--accent)",
                  fontStyle: "italic",
                  fontWeight: 600,
                }}
              >
                HOY MISMO
              </span>
              .
            </h2>
          </Reveal>
          <Reveal delay={220}>
            <div
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                justifyContent: "center",
                marginTop: 8,
              }}
            >
              <Button
                href="mailto:dfjimeneza03@gmail.com"
                variant="primary"
                size="lg"
                icon="mail"
                iconRight="arrowUpRight"
              >
                dfjimeneza03@gmail.com
              </Button>
            </div>
          </Reveal>
        </div>

        {/* footer */}
        <footer
          style={{
            marginTop: "clamp(80px, 10vw, 120px)",
            paddingTop: 32,
            paddingBottom: 32,
            borderTop: "1px solid var(--hairline)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 24,
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <LogoMark size={22} />
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 14,
                fontWeight: 600,
                color: "var(--fg1)",
              }}
            >
              Diego Jimenez
            </span>
            <span
              style={{
                color: "var(--fg3)",
                fontSize: 12,
                letterSpacing: "0.16em",
                textTransform: "uppercase",
              }}
            >
              · DISEÑADOR MULTIMEDIA
            </span>
          </div>
          <div
            style={{
              display: "flex",
              gap: 24,
              alignItems: "center",
              color: "var(--fg3)",
              fontSize: 12,
            }}
          >
            <span>© COL</span>
            <span>Diseñado y construido por diego jimenez</span>
            <span
              style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
            >
              <Icon name="dot" size={6} style={{ color: "var(--success)" }} />
              Disponible en 2026
            </span>
          </div>
        </footer>
      </div>
    </section>
  );
};

Object.assign(window, {
  Nav,
  Hero,
  SobreMi,
  Proyectos,
  Herramientas,
  Contacto,
});
