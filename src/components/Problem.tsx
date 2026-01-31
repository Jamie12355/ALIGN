import { site } from "@/content/site";

export default function Problem() {
  const { problem } = site;

  return (
    <section id="problem" className="bg-stone-50 py-20">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          {problem.title}
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {problem.items.map((p) => (
            <div
              key={p.title}
              className="rounded-xl border border-stone-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-base font-semibold text-stone-900">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
