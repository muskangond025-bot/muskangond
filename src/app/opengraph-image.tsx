import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Muskan Gond — Website Design & Frontend Development";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  let portraitDataUrl = "";
  try {
    const portraitBuffer = await readFile(
      join(process.cwd(), "public", "images", "muskan-portrait.png")
    );
    portraitDataUrl = `data:image/png;base64,${portraitBuffer.toString("base64")}`;
  } catch {
    portraitDataUrl = "";
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#faf9f6",
          backgroundImage:
            "radial-gradient(circle at 82% 52%, rgba(109, 40, 217, 0.24) 0%, rgba(250, 249, 246, 0) 56%), radial-gradient(circle at 12% 18%, rgba(196, 181, 253, 0.34) 0%, rgba(250, 249, 246, 0) 48%)",
          padding: "56px 68px 0px 76px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Left Brand Copy */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            paddingBottom: "56px",
            maxWidth: "660px",
          }}
        >
          {/* Wordmark */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "12px",
                backgroundColor: "#0f172a",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                fontWeight: 900,
              }}
            >
              M
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "34px",
                fontWeight: 900,
                color: "#0f172a",
                letterSpacing: "-0.03em",
              }}
            >
              Muskan
              <span style={{ color: "#6d28d9" }}>.</span>
            </div>
          </div>

          {/* Main Headline */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                alignSelf: "flex-start",
                borderRadius: "999px",
                border: "1px solid rgba(109, 40, 217, 0.28)",
                backgroundColor: "#f3efff",
                padding: "8px 18px",
                fontSize: "18px",
                fontWeight: 700,
                color: "#6d28d9",
              }}
            >
              <div
                style={{
                  width: "9px",
                  height: "9px",
                  borderRadius: "999px",
                  backgroundColor: "#6d28d9",
                }}
              />
              Open to Client Projects
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: "74px",
                fontWeight: 900,
                lineHeight: 1.02,
                letterSpacing: "-0.04em",
                color: "#0f172a",
              }}
            >
              <span>Muskan</span>
              <span style={{ color: "#6d28d9" }}>Gond.</span>
            </div>

            <div
              style={{
                fontSize: "24px",
                lineHeight: 1.4,
                color: "#3d4b60",
                maxWidth: "560px",
              }}
            >
              Modern, responsive websites &amp; frontends for businesses,
              brands &amp; special moments.
            </div>
          </div>

          {/* Bottom Contact Strip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              fontSize: "18px",
              fontWeight: 600,
              color: "#526176",
            }}
          >
            <span style={{ color: "#0f172a" }}>
              Website Design &amp; Frontend
            </span>
            <span style={{ color: "#6d28d9" }}>•</span>
            <span>muskangond.vercel.app</span>
          </div>
        </div>

        {/* Right Portrait Arch Stage */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            width: "390px",
            height: "100%",
            position: "relative",
          }}
        >
          {/* Violet Arch Backdrop */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              width: "340px",
              height: "450px",
              borderTopLeftRadius: "999px",
              borderTopRightRadius: "999px",
              background:
                "linear-gradient(160deg, #c4b5fd 0%, #8b5cf6 38%, #6d28d9 82%, #4c1d95 100%)",
            }}
          />

          {portraitDataUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={portraitDataUrl}
              alt="Muskan Gond"
              width={360}
              height={480}
              style={{
                objectFit: "contain",
                objectPosition: "bottom",
                position: "relative",
              }}
            />
          ) : null}
        </div>
      </div>
    ),
    { ...size }
  );
}
