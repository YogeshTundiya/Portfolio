import { ImageResponse } from "next/og";

export const alt =
  "Yogesh Tundiya — Full-Stack Developer & Creative Engineer";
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
          backgroundColor: "#F6F6F2",
          color: "#171717",
          padding: "56px 68px",
          borderTop: "8px solid #FA5F05",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Editorial Masthead */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingBottom: "24px",
            borderBottom: "1px solid #DCDCD6",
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
                letterSpacing: "0.18em",
                color: "#171717",
              }}
            >
              FOUNDER OF CODEX INFOTECH
            </span>
          </div>

          <span
            style={{
              fontSize: "17px",
              fontWeight: 600,
              letterSpacing: "0.14em",
              color: "#666666",
            }}
          >
            GUJARAT, INDIA
          </span>
        </div>

        {/* Center Monumental Identity */}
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
              fontSize: "96px",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
              color: "#171717",
            }}
          >
            <span>YOGESH TUNDIYA</span>
            <span style={{ color: "#FA5F05" }}>.</span>
          </div>

          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              letterSpacing: "-0.015em",
              color: "#666666",
              maxWidth: "920px",
              lineHeight: 1.3,
            }}
          >
            Full-Stack Developer &amp; Creative Engineer
          </div>
        </div>

        {/* Bottom Capability Strip & Canonical Domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            paddingTop: "26px",
            borderTop: "1px solid #DCDCD6",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            {["NEXT.JS & REACT", "AI / ML PIPELINES", "WEB3 & SOLIDITY"].map(
              (tag) => (
                <div
                  key={tag}
                  style={{
                    padding: "9px 16px",
                    backgroundColor: "#171717",
                    color: "#FFFFFF",
                    fontSize: "14px",
                    fontWeight: 700,
                    letterSpacing: "0.14em",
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
              letterSpacing: "0.06em",
              color: "#171717",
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
