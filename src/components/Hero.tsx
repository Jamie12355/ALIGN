"use client";

import { site } from "@/content/site";

export default function Hero() {
  const { hero, applyUrl, telegramUrl, pilotTag } = site;

  return (
    <section className="relative overflow-hidden bg-stone-950 text-white">
      <div className="relative mx-auto max-w-3xl px-6 pb-20 pt-28 text-center sm:pt-36">
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-stone-500">
          {pilotTag}
        </p>
        <h1 className="text-balance text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
          {hero.title}
        </h1>
        <p className="mt-5 text-base text-stone-500 sm:text-lg">
          {hero.subtitle}
        </p>

        {/* Boundary statement — primary rejection line */}
        <p className="mt-8 text-sm font-semibold uppercase tracking-wide text-stone-300">
          {hero.boundary}
        </p>

        {/* Constraint pills */}
        <ul className="mt-6 flex flex-wrap justify-center gap-3">
          {hero.bullets.map((b) => (
            <li
              key={b}
              className="rounded-full border border-stone-800 px-4 py-1.5 text-xs text-stone-500"
            >
              {b}
            </li>
          ))}
        </ul>

        {/* CTAs */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center rounded-lg bg-stone-100 px-7 text-sm font-semibold text-stone-950 transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-400"
          >
            Apply
          </a>
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center rounded-lg border border-stone-800 px-7 text-sm text-stone-500 transition hover:border-stone-600 hover:text-stone-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-600"
          >
            Telegram Channel
          </a>
        </div>
      </div>
    </section>
  );
}
