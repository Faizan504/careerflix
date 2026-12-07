import { OG_SIZE, ogImage } from "@/lib/og";
import { moduleBySlug, modules, type ModuleSlug } from "@/lib/content/modules";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "CareerFlix product module";

export function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const m = moduleBySlug[(await params).slug as ModuleSlug];
  return ogImage({ eyebrow: m.name, title: m.title[0], accent: m.title[1] });
}
