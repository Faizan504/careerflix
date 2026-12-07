import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "CareerFlix — Screen everyone. Interview the best.";

export default function Image() {
  return ogImage({ eyebrow: "Hiring software", title: "Screen everyone.", accent: "Interview the best." });
}
