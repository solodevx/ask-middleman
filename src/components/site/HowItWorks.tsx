import { steps } from "@/data/home";

export function HowItWorks() {
  return (
    <section className="bg-ash px-5 py-20 lg:px-16 lg:py-28">
      <h2 className="wide text-4xl leading-tight sm:text-5xl">How it works</h2>
      <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0">
        {steps.map((step, index) => (
          <li key={step.title} className="reveal border-l border-line pl-6 md:pr-10">
            <span className="text-mist">Step {index + 1}</span>
            <h3 className="wide mt-2 text-3xl">{step.title}</h3>
            <p className="mt-3 max-w-xs text-lg leading-relaxed text-white/80">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
