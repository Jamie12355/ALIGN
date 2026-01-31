import { site } from "@/content/site";

export default function Footer() {
  const { footer, contactEmail, applyUrl, telegramUrl, siteName } = site;

  return (
    <footer className="bg-stone-950 py-16 text-stone-400">
      <div className="mx-auto max-w-3xl px-6">
        {/* CTAs */}
        <div className="mb-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center rounded-lg bg-amber-500 px-8 text-sm font-semibold text-stone-950 shadow-lg shadow-amber-500/20 transition hover:bg-amber-400"
          >
            Apply Now
          </a>
          <a
            href={telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center rounded-lg border border-stone-700 px-8 text-sm font-semibold text-stone-300 transition hover:border-stone-500 hover:text-white"
          >
            Telegram Channel
          </a>
        </div>

        {/* Disclaimer */}
        <div className="rounded-xl border border-stone-800 bg-stone-900/50 p-6">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-stone-500">
            Disclaimer
          </p>
          <p className="text-xs leading-relaxed text-stone-500">
            {footer.disclaimerEN}
          </p>
          <p className="mt-3 text-xs leading-relaxed text-stone-600">
            {footer.disclaimerCN}
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-center gap-2 text-xs text-stone-600 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {siteName}. All rights reserved.</p>
          <a
            href={`mailto:${contactEmail}`}
            className="underline transition hover:text-stone-400"
          >
            {contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
