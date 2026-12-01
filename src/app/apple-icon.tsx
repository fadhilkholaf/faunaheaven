import { ImageResponse } from "next/og";
import { pawPrint, site } from "../lib/site";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS home-screen icon: full-bleed (iOS rounds the corners itself).
export default function AppleIcon() {
    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: site.colors.forest,
                }}
            >
                <svg
                    width="112"
                    height="112"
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
        ),
        size,
    );
}
