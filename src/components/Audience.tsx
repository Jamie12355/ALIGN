import { site } from "@/content/site";

export default function Audience() {
  const { audience } = site;

  return (
    <section id="who" className="bg-stone-50 py-20">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          Who this is for
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {/* For you */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-6">
            <h3 className="mb-4 text-base font-semibold text-emerald-800">
              This is for you if…
            </h3>
            <ul className="space-y-3">
              {audience.forYou.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-stone-700">
                  <span className="mt-0.5 shrink-0 text-emerald-600" aria-hidden>
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Not for you */}
          <div className="rounded-xl border border-red-200 bg-red-50/50 p-6">
            <h3 className="mb-4 text-base font-semibold text-red-800">
              This is NOT for you if…
            </h3>
            <ul className="space-y-3">
              {audience.notForYou.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-stone-700">
                  <span className="mt-0.5 shrink-0 text-red-500" aria-hidden>
                    ✗
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
