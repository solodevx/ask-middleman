import type { Metadata } from "next";
import Image from "next/image";
import { Title } from "@/components/site/Title";
import { newTab } from "@/config/brands";
import { site, socials } from "@/config/site";

export const metadata: Metadata = { title: "Contact" };

const ways = [
  { label: "WhatsApp", value: "Send me a message", href: site.whatsapp },
  { label: "Call", value: site.phone, href: `tel:+${site.phoneInternational}` },
  { label: "Email", value: site.email, href: `mailto:${site.email}` },
  ...socials.map((social) => ({ label: social.label, value: "Follow me there", href: social.href })),
];

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-ash lg:grid lg:min-h-svh lg:grid-cols-[1fr_44vw]">
      <div className="relative h-[52svh] lg:order-2 lg:h-auto">
        <Image src="/placeholders/study.webp" alt="" fill priority sizes="(min-width: 1024px) 44vw, 100vw" className="object-cover" />
      </div>
      <div className="relative z-10 flex flex-col justify-center px-5 pb-20 lg:pb-24 lg:pl-16 lg:pr-0 lg:pt-32">
        <Title as="h1" lines={["Contact"]} className="-mt-[9vw] text-[17vw] lg:-mr-[10vw] lg:mt-0 lg:text-[min(10vw,9.4rem)]" />
        <p className="mt-6 max-w-[27rem] leading-relaxed text-white/85">
          Tell me what you want, which city, and your budget. I will come back to you with what fits.
        </p>
        <ul className="mt-9 max-w-[34rem] border-t border-line lg:mr-14">
          {ways.map((way) => (
            <li key={way.label}>
              <a href={way.href} {...(way.href.startsWith("http") && newTab)} className="group flex min-h-16 flex-wrap items-center justify-between gap-x-6 border-b border-line py-3">
                <span className="font-display text-2xl group-hover:underline">{way.label}</span>
                <span className="break-all text-white/75">{way.value}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
