/* Portfolio — project preview visuals (custom abstract compositions) */

/* ---------- 01 — Editorial / Audiovisual poster ---------- */
const PreviewEditorial = ({ hover }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "#0E1418",
      overflow: "hidden",
    }}
  >
    {/* aurora */}
    <div
      style={{
        position: "absolute",
        inset: "-20%",
        background:
          "radial-gradient(closest-side at 30% 40%, rgba(0,149,255,0.35), transparent 60%), radial-gradient(closest-side at 70% 70%, rgba(0,149,255,0.18), transparent 65%)",
        filter: "blur(40px)",
        transform: hover ? "scale(1.08) rotate(2deg)" : "scale(1) rotate(0deg)",
        transition: "transform 800ms var(--ease-out)",
      }}
    />
    {/* grid */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
        maskImage:
          "linear-gradient(180deg, transparent, black 30%, black 70%, transparent)",
      }}
    />
    {/* poster type */}
    <div
      style={{
        position: "absolute",
        left: 32,
        top: 32,
        right: 32,
        display: "flex",
        flexDirection: "column",
        gap: 4,
        fontFamily: "var(--font-display)",
        color: "var(--fg1)",
        letterSpacing: "-0.04em",
        lineHeight: 0.86,
        fontWeight: 700,
      }}
    >
      <span
        style={{
          fontSize: 11,
          letterSpacing: "0.24em",
          textTransform: "uppercase",
          fontWeight: 400,
          color: "var(--fg3)",
          fontFamily: "var(--font-body)",
        }}
      >
        Vol. 04 · Editorial
      </span>
    </div>
    {/* footer */}
    <div
      style={{
        position: "absolute",
        left: 32,
        right: 32,
        bottom: 28,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-end",
        fontFamily: "var(--font-body)",
        fontSize: 11,
        color: "var(--fg3)",
        letterSpacing: "0.14em",
        textTransform: "uppercase",
      }}
    ></div>
  </div>
);

/* ---------- 02 — Brand identity sheet ---------- */
const PreviewBrand = ({ hover }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "#1A1A1A",
      overflow: "hidden",
    }}
  >
    {/* swatches column */}
    <div
      style={{
        position: "absolute",
        left: 24,
        top: 24,
        bottom: 24,
        width: 60,
        display: "flex",
        flexDirection: "column",
        gap: 8,
      }}
    >
      {[].map((c, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            borderRadius: 8,
            background: c,
            border: "1px solid rgba(255,255,255,0.06)",
            transform: hover
              ? `translateX(${i % 2 ? 4 : 0}px)`
              : "translateX(0)",
            transition: `transform 500ms var(--ease-out) ${i * 40}ms`,
          }}
        />
      ))}
    </div>
    {/* logo lockup */}
    <div
      style={{
        position: "absolute",
        left: 110,
        top: 32,
        right: 32,
        display: "flex",
        flexDirection: "column",
        gap: 10,
      }}
    >
      <span
        style={{
          fontSize: 10,
          letterSpacing: "0.24em",
          textTransform: "uppercase",
          color: "var(--fg3)",
          fontFamily: "var(--font-body)",
        }}
      >
         BRAND SYSTEM
      </span>
      <div
        style={{ display: "flex", alignItems: "center", gap: 14 }}
        data-comment-anchor="175248cca1-div-83-7"
      />
    </div>
    {/* type spec — removed */}
  </div>
);

/* ---------- 03 — UX/UI mobile mockup ---------- */
const PreviewUI = ({ hover }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background: "linear-gradient(180deg, #1B1B1B 0%, #141414 100%)",
      overflow: "hidden",
      display: "grid",
      placeItems: "center",
    }}
  >
    {/* ambient dots */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundImage:
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)",
        backgroundSize: "16px 16px",
      }}
    />
    {/* phone — removed */}
  </div>
);

/* ---------- 04 — Audiovisual / Motion (cinematic timeline) ---------- */
const PreviewMotion = ({ hover }) => {
  const bars = useMemo(
    () =>
      Array.from(
        { length: 64 },
        (_, i) =>
          20 +
          Math.abs(Math.sin(i * 0.6) * 30) +
          Math.abs(Math.cos(i * 0.21) * 30),
      ),
    [],
  );
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "#0B0B0B",
        overflow: "hidden",
      }}
    >
      {/* cinematic frame — removed */}
      {/* timeline — removed */}
    </div>
  );
};

/* ---------- 05 — 3D wireframe object ---------- */
const Preview3D = ({ hover }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      background:
        "radial-gradient(ellipse at 50% 60%, #1B1F26 0%, #0B0D11 60%, #050608 100%)",
      overflow: "hidden",
      display: "grid",
      placeItems: "center",
    }}
  >
    {/* perspective floor grid */}
    <div
      style={{
        position: "absolute",
        left: "-20%",
        right: "-20%",
        bottom: 0,
        height: "55%",
        background: "linear-gradient(transparent, rgba(0,149,255,0.04))",
        transformOrigin: "bottom",
        transform: "perspective(600px) rotateX(60deg)",
        backgroundImage:
          "linear-gradient(rgba(0,149,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(0,149,255,0.18) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
        maskImage:
          "linear-gradient(transparent, black 30%, black 80%, transparent)",
      }}
    />
    {/* object — removed */}
    {/* spec readout — removed */}
    {/* label — removed */}
  </div>
);

Object.assign(window, {
  PreviewEditorial,
  PreviewBrand,
  PreviewUI,
  PreviewMotion,
  Preview3D,
});
