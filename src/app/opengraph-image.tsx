import { ImageResponse } from "next/og";
import { portfolioData } from "@/data/portfolio";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  const { personal } = portfolioData;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F7F6F2",
          padding: "72px",
          color: "#252B32",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "12px",
                backgroundColor: "#527C70",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "22px",
                fontWeight: 700,
                color: "#F7F6F2",
              }}
            >
              {personal.initials}
            </div>
            <div style={{ fontSize: "22px", fontWeight: 600, color: "#252B32" }}>
              {personal.displayName}
            </div>
          </div>

          <div
            style={{
              fontSize: "17px",
              fontWeight: 600,
              color: "#527C70",
              backgroundColor: "#DCE7E1",
              padding: "10px 20px",
              borderRadius: "9999px",
            }}
          >
            Oracle AI Vector Search Certified
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              color: "#252B32",
            }}
          >
            {personal.fullName}
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 500,
              color: "#527C70",
            }}
          >
            {personal.roleHeadline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #E6E5DF",
            paddingTop: "24px",
            fontSize: "19px",
            color: "#738091",
          }}
        >
          <span>Python • SQL & MySQL • React • Applied AI/ML</span>
          <span>{personal.location}</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
