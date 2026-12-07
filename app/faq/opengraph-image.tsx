import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Answers to common questions — CareerFlix";

export default function Image() {
  return ogImage({ eyebrow: "FAQ", title: "Answers to", accent: "common questions" });
}
