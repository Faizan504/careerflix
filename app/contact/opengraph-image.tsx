import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "We would love to hear from you — CareerFlix";

export default function Image() {
  return ogImage({ eyebrow: "Contact", title: "We would love", accent: "to hear from you" });
}
