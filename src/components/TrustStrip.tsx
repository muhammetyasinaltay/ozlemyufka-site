import { STATS } from "@/lib/site";

export default function TrustStrip() {
  return (
    <section className="border-y border-line bg-paper">
      <div className="wrap grid grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <div
            key={s.label}
            className={`px-6 py-10 text-center ${i % 2 === 1 ? "border-l border-line" : ""} ${
              i >= 2 ? "max-lg:border-t" : ""
            } ${i > 0 ? "lg:border-l" : ""} border-line`}
          >
            <h3 className="text-[2.1rem] text-clay">{s.value}</h3>
            <p className="mt-1.5 text-[.72rem] font-semibold uppercase tracking-[.08em] text-ink-soft">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
