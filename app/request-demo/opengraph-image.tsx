import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "See CareerFlix in action — CareerFlix";

export default function Image() {
  return ogImage({ eyebrow: "Request a demo", title: "See CareerFlix", accent: "in action" });
}
