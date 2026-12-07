import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "CareerFlix Privacy Policy — CareerFlix";

export default function Image() {
  return ogImage({ eyebrow: "Legal", title: "CareerFlix", accent: "Privacy Policy" });
}
