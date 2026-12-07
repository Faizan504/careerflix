import { OG_SIZE, ogImage } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Connect CareerFlix to your tools — CareerFlix";

export default function Image() {
  return ogImage({ eyebrow: "Integrations and API", title: "Connect CareerFlix", accent: "to your tools" });
}
