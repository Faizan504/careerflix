import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Hiring should feel clear, fair and fast — CareerFlix";

export default function Image() {
  return ogImage({ eyebrow: "About CareerFlix", title: "Hiring should feel", accent: "clear, fair and fast" });
}
