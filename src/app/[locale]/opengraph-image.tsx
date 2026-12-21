import { ImageResponse } from "next/og";

// Social preview card (LinkedIn, WhatsApp, X…). Generated at build time.
// Keep every line here consistent with the site: no unverifiable numbers.
export const alt = "Mohamed Ayman — Full-Stack Developer (Frontend-focused)";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STACK = ["React", "Next.js", "TypeScript", "Node.js", "MongoDB"];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 80px",
          background: "linear-gradient(135deg, #020817 0%, #0a0f2e 50%, #0f1645 100%)",
          color: "#f8fafc",
        }}
      >
        <div style={{ fontSize: 84, fontWeight: 800, letterSpacing: -2 }}>Mohamed Ayman</div>
        <div
          style={{
            fontSize: 40,
            fontWeight: 700,
            marginTop: 12,
            backgroundImage: "linear-gradient(90deg, #8b5cf6, #06b6d4)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Full-Stack Developer (Frontend-focused)
        </div>
        <div style={{ display: "flex", gap: 14, marginTop: 40 }}>
          {STACK.map((tech) => (
            <div
              key={tech}
              style={{
                fontSize: 24,
                padding: "8px 20px",
                borderRadius: 999,
                border: "1px solid rgba(139,92,246,0.45)",
                background: "rgba(139,92,246,0.12)",
              }}
            >
              {tech}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 26, color: "#94a3b8", marginTop: 40 }}>
          Cairo, Egypt · Open to full-time roles and freelance projects
        </div>
        <div style={{ fontSize: 22, color: "#64748b", marginTop: 56 }}>portfolio-ma-rouge.vercel.app</div>
      </div>
    ),
    size,
  );
}
