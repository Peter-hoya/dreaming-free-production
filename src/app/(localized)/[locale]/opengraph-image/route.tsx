import { ImageResponse } from "next/og";
import { isLocale } from "@/data/site";

export const runtime = "edge";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ locale: string }> },
) {
  const { locale: rawLocale } = await params;
  const korean = isLocale(rawLocale) && rawLocale === "ko";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: "64px 72px",
          background: "#fcf6f3",
          color: "#2b1820",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", width: "100%", alignItems: "stretch", gap: 56 }}>
          <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 32, fontWeight: 700 }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 11,
                  background: "#7c0e44",
                  color: "#fcf6f3",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 24,
                  fontWeight: 800,
                }}
              >
                N
              </div>
              <span>Nuvio</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <div style={{ maxWidth: 700, fontSize: 66, fontWeight: 760, lineHeight: 1.08, letterSpacing: -2.5, color: "#7c0e44" }}>
                {korean ? "Salary & tax calculators for Korea, 2026" : "Fast, private online tools & calculators"}
              </div>
              <div style={{ color: "#6b5059", fontSize: 27 }}>
                {korean
                  ? "Take-home pay · Year-end tax refund · Social insurance"
                  : "PDF · Image · Finance · Unit & Time Zone · Developer Tools"}
              </div>
            </div>
          </div>
          {korean ? (
            <div style={{ display: "flex", width: 330, flexDirection: "column", justifyContent: "center", gap: 18, borderRadius: 28, background: "#f2dace", padding: 36 }}>
              <div style={{ color: "#6b5059", fontSize: 24 }}>KRW 40M salary</div>
              <div style={{ color: "#7c0e44", fontSize: 54, fontWeight: 800, letterSpacing: -2 }}>2,943,543</div>
              <div style={{ color: "#6b5059", fontSize: 24 }}>KRW per month, after tax</div>
              <div style={{ display: "flex", height: 8, borderRadius: 8, background: "#d49a9a", marginTop: 12 }}>
                <div style={{ width: "88%", borderRadius: 8, background: "#aa5e7a" }} />
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", width: 330, flexDirection: "column", justifyContent: "center", gap: 18, borderRadius: 28, background: "#f2dace", padding: 36 }}>
              <div style={{ color: "#6b5059", fontSize: 22, fontWeight: 700 }}>100% IN-BROWSER</div>
              <div style={{ color: "#7c0e44", fontSize: 48, fontWeight: 800, letterSpacing: -1.5, lineHeight: 1.1 }}>Zero uploads.</div>
              <div style={{ color: "#6b5059", fontSize: 23, lineHeight: 1.4 }}>
                Merge PDFs, compress images, estimate loans & convert units instantly.
              </div>
            </div>
          )}
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800" },
    },
  );
}
