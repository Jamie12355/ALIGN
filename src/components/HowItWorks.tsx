import { site } from "@/content/site";

export default function HowItWorks() {
  const { howItWorks } = site;

  return (
    <section id="how-it-works" className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="text-center text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
          {howItWorks.title}
        </h2>

        <ol className="relative mt-14 border-l-2 border-stone-200 pl-8">
          {howItWorks.steps.map((step, i) => (
            <li
              key={i}
              className={`relative ${i < howItWorks.steps.length - 1 ? "pb-10" : ""}`}
            >
              <span className="absolute -left-[2.55rem] flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-stone-950">
                {i + 1}
              </span>
              <p className="text-sm leading-relaxed text-stone-700 sm:text-base">
                {step}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
