import { ImageResponse } from "next/og";
import { pawPrint, site } from "../lib/site";

export const alt = "FaunaHeaven — Pelajari alam. Cintai alam lebih dalam.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Default social preview card for every page without its own image.
export default function OpengraphImage() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "72px 80px",
                    background: site.colors.paper,
                    color: "#18352a",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <div
                        style={{
                            width: 76,
                            height: 76,
                            borderRadius: 20,
                            background: site.colors.forest,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <svg
                            width="46"
                            height="46"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#ffffff"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            {pawPrint.circles.map((circle) => (
                                <circle key={`${circle.cx}-${circle.cy}`} {...circle} />
                            ))}
                            <path d={pawPrint.path} />
                        </svg>
                    </div>
                    <div style={{ display: "flex", fontSize: 44, fontWeight: 700 }}>
                        Fauna
                        <span style={{ color: site.colors.coral }}>Heaven</span>
                    </div>
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            fontSize: 92,
                            lineHeight: 1.05,
                            letterSpacing: "-0.04em",
                        }}
                    >
                        <span>Pelajari alam.</span>
                        <span style={{ display: "flex" }}>
                            <span style={{ color: site.colors.coral }}>Cintai alam</span>
                            &nbsp;lebih dalam.
                        </span>
                    </div>
                    <div
                        style={{
                            marginTop: 28,
                            fontSize: 30,
                            color: "#52605a",
                        }}
                    >
                        Kursus konservasi, jurnal lapangan, dan kuis berhadiah koin.
                    </div>
                </div>
                <div
                    style={{
                        display: "flex",
                        height: 14,
                        borderRadius: 7,
                        background: `linear-gradient(90deg, ${site.colors.forest}, ${site.colors.coral})`,
                    }}
                />
            </div>
        ),
        size,
    );
}
