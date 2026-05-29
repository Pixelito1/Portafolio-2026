/* Portfolio — Proyectos
   Datos, tarjeta y sección completa de proyectos.
   Depende de: primitives.jsx (Reveal, Icon, Tag, Eyebrow)
*/

/* =================================================================
   DATOS — edita aquí título, descripción, categorías, imágenes y enlaces
   ================================================================= */
const PROJECTS = [
  {
    n: "01",
    year: "2025",
    title: "Sodexo",
    subtitle: "Piezas de comunicación",
    description:
      "Piezas gráficas y audiovisuales para comunicación corporativa, campañas internas, contenido digital, eventos empresariales y fortalecimiento de marca institucional.",
    types: ["Diseño Gráfico", "Audiovisual"],
    software: ["Photoshop", "Illustrator", "Premiere Pro"],
    image: "images/Sodexo.png",
    href: "https://www.behance.net/gallery/232016149/Portfolio-2025",
    accent: "#0095FF",
  },
  {
    n: "02",
    year: "2026",
    title: "Nova Sync",
    subtitle: "Brand system · Producto digital",
    description:
      "Piezas de brand design enfocadas en identidad visual, contenido digital, branding estratégico, redes sociales y desarrollo gráfico de marca.",
    types: ["Brand Design", "Motion Graphics", "UX/UI"],
    software: ["Photoshop", "Illustrator", "After Effects"],
    image: "images/NovaSync.png",
    href: "https://docs.google.com/presentation/d/1DstTmntyVCDlavQot-xmOP0YSxzLWHEoJ0ObWlRM6K4/edit?usp=sharing",
    accent: "#0095FF",
  },
  {
    n: "03",
    year: "2025",
    title: "Casos de estudio",
    subtitle: "Apps mobile",
    description:
      "Caso de estudio enfocado en UX/UI, estrategia visual y diseño de interfaces digitales centradas en experiencia, funcionalidad y claridad visual.",
    types: ["UX/UI"],
    software: ["Figma"],
    image: "images/Ux-Ui.png",
    href: "https://www.behance.net/gallery/241540955/Casos-de-estudio-UXUI-Aplicaciones-moviles",
    accent: "#62B7FF",
  },
  {
    n: "04",
    year: "2024",
    title: "Cortometraje universitario",
    subtitle: "Corto amateur",
    description:
      "Producción y desarrollo de cortometrajes enfocados en narrativa visual, dirección creativa, edición y composición audiovisual.",
    types: ["Audiovisual", "Motion Graphics"],
    software: ["Premiere Pro", "DaVinci Resolve", "After Effects"],
    image: "images/Alien.PNG",
    href: "https://www.youtube.com/watch?v=iZRQi_Nlvp0",
    accent: "#FF8C3C",
  },
  {
    n: "05",
    year: "2026",
    title: "Experiencia 3D",
    subtitle: "Realidad aumentada · WebGL",
    description:
      "Desarrollo de experiencia interactiva en Three.js con modelado 3D, animación y exploración visual en entorno web.",
    types: ["3D"],
    software: ["Autodesk Maya", "Blender", "Three.js"],
    image: "images/Cafetera.PNG",
    href: "https://nest2022.github.io/Inssa3dModel/Interfaz.html?modelo=cafetera",
    accent: "#7CC5FF",
  },
];

/* =================================================================
   TARJETA DE PROYECTO
   ================================================================= */
const ProjectCard = ({ p, i }) => {
  const [hover, setHover] = useState(false);
  const reverse = i % 2 === 1;

  return (
    <Reveal delay={i * 60}>
      <article
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        className="project-card"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 8fr) minmax(0, 4fr)",
          gap: "clamp(24px, 4vw, 64px)",
          alignItems: "stretch",
          direction: reverse ? "rtl" : "ltr",
        }}
      >
        {/* ---- Visual ---- */}
        <div style={{ direction: "ltr", position: "relative" }}>
          <a
            href={p.href}
            style={{
              display: "block",
              position: "relative",
              width: "100%",
              height: "100%",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <div
              style={{
                position: "relative",
                width: "100%",
                aspectRatio: "16 / 10",
                borderRadius: 20,
                overflow: "hidden",
                border: "1px solid var(--hairline-strong)",
                background: "var(--surface)",
                boxShadow: hover
                  ? "0 30px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)"
                  : "0 12px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04)",
                transition: "box-shadow 400ms var(--ease-out)",
              }}
            >
              <img
                src={p.image}
                alt={`Vista previa de ${p.title}`}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: hover ? "brightness(1.05)" : "brightness(0.98)",
                  transition: "filter 240ms var(--ease-out)",
                }}
              />

              {/* chip de índice */}
              <div
                style={{
                  position: "absolute",
                  top: 16,
                  left: 16,
                  padding: "6px 12px",
                  borderRadius: 999,
                  background: "rgba(0,0,0,0.45)",
                  backdropFilter: "blur(12px)",
                  border: "1px solid rgba(255,255,255,0.10)",
                  color: "var(--fg1)",
                  fontFamily: "var(--font-body)",
                  fontSize: 11,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span style={{ color: "var(--fg3)" }}>{p.n}</span>
                <span
                  style={{
                    width: 1,
                    height: 10,
                    background: "var(--hairline-strong)",
                  }}
                />
                <span>{p.year}</span>
              </div>

              {/* chip de apertura */}
              <div
                className="open-chip"
                style={{
                  position: "absolute",
                  bottom: 16,
                  right: 16,
                  width: 44,
                  height: 44,
                  borderRadius: 999,
                  background: hover ? "var(--accent)" : "rgba(0,0,0,0.55)",
                  backdropFilter: "blur(12px)",
                  border: hover
                    ? "1px solid var(--accent)"
                    : "1px solid rgba(255,255,255,0.12)",
                  display: "grid",
                  placeItems: "center",
                  color: "var(--fg1)",
                  transform: hover ? "scale(1.06)" : "scale(1)",
                  transition: "all 240ms var(--ease-out)",
                }}
              >
                <Icon name="arrowUpRight" size={18} />
              </div>
            </div>
          </a>
        </div>

        {/* ---- Metadata ---- */}
        <div
          style={{
            direction: "ltr",
            display: "flex",
            flexDirection: "column",
            padding: "8px 0",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: 12,
                color: "var(--fg3)",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
              }}
            >
              {p.subtitle}
            </span>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 600,
                fontSize: "clamp(28px, 3vw, 44px)",
                lineHeight: 1.0,
                letterSpacing: "-0.025em",
                color: "var(--fg1)",
              }}
            >
              {p.title}
            </h3>
          </div>

          <p
            style={{
              color: "var(--fg2)",
              fontSize: 15,
              lineHeight: 1.6,
              maxWidth: 380,
            }}
          >
            {p.description}
          </p>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 12,
              marginTop: 4,
            }}
          >
            <span
              style={{
                fontSize: 10,
                color: "var(--fg3)",
                letterSpacing: "0.20em",
                textTransform: "uppercase",
              }}
            >
              Disciplinas
            </span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {p.types.map((t) => (
                <Tag key={t} accent dot>
                  {t}
                </Tag>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <span
              style={{
                fontSize: 10,
                color: "var(--fg3)",
                letterSpacing: "0.20em",
                textTransform: "uppercase",
              }}
            >
              Software
            </span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {p.software.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </div>

          <a
            href={p.href}
            style={{
              marginTop: "auto",
              paddingTop: 16,
              borderTop: "1px solid var(--hairline)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "space-between",
              color: hover ? "var(--accent)" : "var(--fg1)",
              fontFamily: "var(--font-body)",
              fontSize: 14,
              transition: "color 200ms var(--ease-out)",
            }}
          >
            <span>Ver contenido</span>
            <Icon name="arrowRight" size={16} />
          </a>
        </div>
      </article>
    </Reveal>
  );
};

/* =================================================================
   SECCIÓN PROYECTOS
   ================================================================= */
const Proyectos = () => {
  return (
    <section
      id="proyectos"
      style={{
        position: "relative",
        padding: `${SECTION_PAD} 0`,
        borderTop: "1px solid var(--hairline)",
      }}
    >
      <div style={CONTAINER}>
        {/* Encabezado */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 40,
            flexWrap: "wrap",
            marginBottom: "clamp(56px, 8vw, 96px)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 24,
              maxWidth: 720,
            }}
          >
            <Reveal>
              <Eyebrow>(02) — Proyectos seleccionados</Eyebrow>
            </Reveal>
            <Reveal delay={80}>
              <h2
                className="section-h2"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 600,
                  fontSize: "clamp(40px, 5.4vw, 80px)",
                  lineHeight: 0.96,
                  letterSpacing: "-0.03em",
                  color: "var(--fg1)",
                }}
              >
                Trabajo reciente,
                <br />
                <span style={{ color: "var(--fg3)" }}>
                  de la idea al diseño.
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <div
              className="projects-count"
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 10,
                alignItems: "flex-end",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: 28,
                  fontWeight: 600,
                  letterSpacing: "-0.01em",
                  color: "var(--fg1)",
                }}
              >
                {String(PROJECTS.length).padStart(2, "0")}{" "}
              </span>
              <span
                style={{
                  fontSize: 11,
                  color: "var(--fg3)",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                }}
              >
                casos visibles
              </span>
            </div>
          </Reveal>
        </div>

        {/* Lista de proyectos */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "clamp(72px, 10vw, 140px)",
          }}
        >
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.n} p={p} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

Object.assign(window, { PROJECTS, ProjectCard, Proyectos });
