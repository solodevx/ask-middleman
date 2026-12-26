import Image from "next/image";
import { whatsappMessage, newTab } from "@/config/brands";
import { Title } from "@/components/site/Title";

export function SellBand() {
  return (
    <section className="overflow-hidden bg-clay text-ink lg:grid lg:grid-cols-[1fr_46vw]">
      <div className="relative aspect-[5/4] lg:order-2 lg:aspect-auto lg:min-h-[480px]">
        <Image src="/placeholders/house-pool.webp" alt="Large house with a lit pool at sunset" fill sizes="(min-width: 1024px) 46vw, 100vw" className="object-cover" />
      </div>
      <div className="relative z-10 flex flex-col justify-center px-5 pb-12 lg:py-16 lg:pl-16 lg:pr-0">
        <Title lines={["Selling yours?"]} className="mt-9 text-[9.5vw] lg:mt-0 lg:text-[min(3.8vw,3.6rem)]" />
        <p className="mt-6 max-w-[27rem] text-lg leading-relaxed">
          Land, a house or a whole estate: send me the location, the papers you have and your price. I will look at it and tell you if I can sell it.
        </p>
        <a href={whatsappMessage("Hello Darlington, I have a property I want to sell.")} {...newTab} className="button button-ink mt-7 self-start">Sell with me</a>
      </div>
    </section>
  );
}
