import Image from "next/image";

/** Demo people used in product mockups (same portraits as the New UI design, self-hosted in /public/people; Unsplash licence). */
export const people = {
  lian: { name: "Lian Chen" },
  maya: { name: "Maya Haddad" },
  elena: { name: "Elena Vargas" },
  rupinder: { name: "Rupinder Kaur" },
  dami: { name: "Dami Nwosu" },
  theo: { name: "Théo Moreau" },
  ana: { name: "Ana Silva" },
  jo: { name: "Jo Okafor" },
  sara: { name: "Sara" },
  tom: { name: "Tom" },
  sam: { name: "Sam Patel" },
} as const;

export type PersonKey = keyof typeof people;

export function Avatar({ who, size = 32, className = "" }: { who: PersonKey; size?: number; className?: string }) {
  return (
    <Image
      src={`/people/${who}.jpg`}
      alt=""
      width={size}
      height={size}
      className={`shrink-0 rounded-full object-cover ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
