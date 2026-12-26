import { site } from "@/config/site";

export function FinalCall() {
  return (
    <section className="relative isolate overflow-hidden bg-smoke px-5 py-24 lg:px-16 lg:py-32">
      <div className="smoke" aria-hidden />
      <h2 className="wide max-w-4xl text-4xl leading-[1.05] sm:text-6xl">Have a question about a property? Ask me.</h2>
      <div className="mt-9 flex flex-col gap-3 sm:flex-row">
        <a href={site.whatsapp} className="flex min-h-12 items-center justify-center bg-white px-7 font-semibold text-ink hover:bg-stone">
          Ask on WhatsApp
        </a>
        <a href={`tel:+${site.phoneInternational}`} className="flex min-h-12 items-center justify-center border border-white/60 px-7 font-semibold hover:border-white hover:bg-white/10">
          Call {site.phone}
        </a>
      </div>
    </section>
  );
}
