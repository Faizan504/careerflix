import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "The CareerFlix hiring platform — CareerFlix";

export default function Image() {
  return ogImage({ eyebrow: "The platform", title: "The CareerFlix", accent: "hiring platform" });
}
