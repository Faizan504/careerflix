import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

/** Rounded editorial photo with the New UI "develop" reveal and a slow hover zoom. */
export function Photo({ src, alt, className = "", ratio = "aspect-[16/9]", priority = false, sizes = "(min-width: 1024px) 1100px, 100vw", focus = "50% 50%" }: { src: string; alt: string; className?: string; ratio?: string; priority?: boolean; sizes?: string; focus?: string }) {
  return (
    <Reveal mode="develop" className={`group relative overflow-hidden rounded-[32px] bg-canvas-2 shadow-[0_40px_80px_-50px_rgb(15_22_30/0.5)] ${className}`}>
      <Image src={src} alt={alt} width={1600} height={1067} sizes={sizes} priority={priority} style={{ objectPosition: focus }} className={`${ratio} w-full object-cover transition-transform duration-[1.4s] ease-(--ease-cut) group-hover:scale-[1.04]`} />
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[32px] ring-1 ring-inset ring-black/5" />
    </Reveal>
  );
}
