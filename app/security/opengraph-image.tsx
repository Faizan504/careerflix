import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Built to protect candidate data — CareerFlix";

export default function Image() {
  return ogImage({ eyebrow: "Security and data", title: "Built to protect", accent: "candidate data" });
}
