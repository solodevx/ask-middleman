import { whatsappMessage, newTab } from "@/config/brands";

export function SellStrip({ title, text, button, message }: { title: string; text: string; button: string; message: string }) {
  return (
    <section className="mx-5 mb-20 grid items-end gap-6 border-t border-(--rule-strong) pt-10 lg:mx-16 lg:mb-28 lg:grid-cols-[1fr_auto]">
      <div>
        <h2 className="font-display text-4xl leading-tight lg:text-6xl">{title}</h2>
        <p className="mt-4 max-w-[36rem] text-lg leading-relaxed text-(--soft)">{text}</p>
      </div>
      <a href={whatsappMessage(message)} {...newTab} className="button button-theme justify-self-start">{button}</a>
    </section>
  );
}
