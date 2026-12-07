import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Simple plans that grow with your hiring — CareerFlix";

export default function Image() {
  return ogImage({ eyebrow: "Pricing", title: "Simple plans that", accent: "grow with your hiring" });
}
