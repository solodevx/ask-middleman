import { Plus } from "lucide-react";
import { Title } from "@/components/site/Title";
import { questions } from "@/data/home";

export function Questions() {
  return (
    <section className="overflow-hidden bg-ash px-5 py-20 lg:grid lg:grid-cols-[36vw_1fr] lg:gap-10 lg:px-16 lg:py-28">
      <Title lines={["Ask me", "first"]} className="self-start text-[14vw] lg:text-[min(6.6vw,6.2rem)]" />
      <div className="mt-10 border-t border-line lg:mt-0">
        {questions.map((item) => (
          <details key={item.question} name="questions" className="group border-b border-line">
            <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-semibold leading-snug [&::-webkit-details-marker]:hidden">
              {item.question}
              <Plus aria-hidden className="size-6 shrink-0 text-clay transition-transform group-open:rotate-45" />
            </summary>
            <p className="max-w-[40rem] pb-7 pr-10 leading-relaxed text-white/85">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
