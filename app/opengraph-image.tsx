import { ImageResponse } from "next/og";

export const alt = "Yogesh Tundiya — Full-Stack Software Engineer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F6F6F4",
          color: "#0F1012",
          padding: "56px 68px",
          borderTop: "8px solid #FA5F05",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingBottom: "24px",
            borderBottom: "1px solid #D8D8D2",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "10px",
                height: "10px",
                backgroundColor: "#FA5F05",
              }}
            />
            <span
              style={{
                fontSize: "18px",
                fontWeight: 700,
                letterSpacing: "0.14em",
                color: "#0F1012",
              }}
            >
              FOUNDER AT CODEX INFOTECH
            </span>
          </div>

          <span
            style={{
              fontSize: "17px",
              fontWeight: 600,
              letterSpacing: "0.12em",
              color: "#4E4C4A",
            }}
          >
            GUJARAT, INDIA
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            marginTop: "12px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              fontSize: "92px",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 0.96,
              color: "#0F1012",
            }}
          >
            <span>Yogesh Tundiya</span>
            <span style={{ color: "#FA5F05" }}>.</span>
          </div>

          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              letterSpacing: "-0.015em",
              color: "#4E4C4A",
              maxWidth: "960px",
              lineHeight: 1.3,
            }}
          >
            Full-Stack Software Engineer — Next.js, TypeScript &amp; Python
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: "26px",
            borderTop: "1px solid #D8D8D2",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            {["NEXT.JS & TYPESCRIPT", "NODE.JS & APIS", "APPLIED PYTHON"].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    padding: "9px 16px",
                    backgroundColor: "#0F1012",
                    color: "#FFFFFF",
                    fontSize: "14px",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                  }}
                >
                  {tag}
                </div>
              )
            )}
          </div>

          <span
            style={{
              fontSize: "18px",
              fontWeight: 700,
              letterSpacing: "0.04em",
              color: "#0F1012",
            }}
          >
            yogesh-tundiya.vercel.app
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
