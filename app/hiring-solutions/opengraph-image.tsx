import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Hiring workflows for every team — CareerFlix";

export default function Image() {
  return ogImage({ eyebrow: "Solutions", title: "Hiring workflows", accent: "for every team" });
}
