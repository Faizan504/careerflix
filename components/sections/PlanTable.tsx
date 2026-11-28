import { Check, Minus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

export function CellValue({ v }: { v: string | boolean }) {
  if (v === true) return <Check className="mx-auto size-5 text-brand" strokeWidth={3} aria-label="Included" />;
  if (v === false) return <Minus className="mx-auto size-4 text-muted-2" aria-label="Not included" />;
  return <>{v}</>;
}

export function PlanTable({
  title,
  note,
  columns,
  rows,
  highlight,
  firstColLabel = "Plan",
}: {
  title?: string;
  note?: string;
  columns: string[];
  rows: { label: string; values: (string | boolean)[] }[];
  highlight?: number;
  firstColLabel?: string;
}) {
  return (
    <Reveal>
      {title && <h2 className="display text-3xl text-ink sm:text-4xl">{title}</h2>}
      {note && <p className="mt-3 text-muted">{note}</p>}
      <div className="mt-8 overflow-x-auto rounded-3xl border border-line bg-white">
        <table className="w-full min-w-[640px] text-left text-[0.95rem]">
          <thead>
            <tr className="border-b border-line bg-canvas">
              <th scope="col" className="px-6 py-4 font-semibold text-muted">
                {firstColLabel}
              </th>
              {columns.map((c, i) => (
                <th key={c} scope="col" className={`px-4 py-4 text-center font-bold ${i === highlight ? "bg-brand text-white" : "text-ink"}`}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-line last:border-0">
                <th scope="row" className="px-6 py-4 font-semibold text-ink">
                  {r.label}
                </th>
                {r.values.map((v, i) => (
                  <td key={i} className={`px-4 py-4 text-center text-ink-2 ${i === highlight ? "bg-brand-wash/70 font-semibold text-ink" : ""}`}>
                    <CellValue v={v} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Reveal>
  );
}
