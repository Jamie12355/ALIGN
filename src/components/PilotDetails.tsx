import { site } from "@/content/site";

export default function PilotDetails() {
  const { pilot } = site;

  return (
    <section id="pilot" className="bg-white py-20">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          {pilot.title}
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {pilot.cards.map((d) => (
            <div
              key={d.title}
              className="rounded-xl border border-stone-200 bg-stone-50 p-6"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-600">
                {d.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                {d.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
