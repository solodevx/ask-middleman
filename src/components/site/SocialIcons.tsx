import { newTab } from "@/config/brands";
import { site, socials } from "@/config/site";

const shapes: Record<string, React.ReactNode> = {
  WhatsApp: <path d="M12 3a9 9 0 0 0-7.7 13.6L3 21l4.5-1.2A9 9 0 1 0 12 3Zm-3 5.2c.3 3.9 2.9 6.5 6.8 6.8l.6-1.9-2-1-1 .9a6 6 0 0 1-2.5-2.5l.9-1-1-2L9 8.200Z" strokeLinejoin="round" />,
  Instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r=".6" fill="currentColor" /></>,
  TikTok: <path d="M14 3.500v11.300a4 4 0 1 1-4-4M14 3.500c.3 2.800 2.200 4.700 5 5" strokeLinecap="round" />,
};

type Props = { className?: string; list?: readonly { label: string; href: string }[]; whatsapp?: string; round?: boolean };

export function SocialIcons({ className = "", list = socials, whatsapp = site.whatsapp, round = false }: Props) {
  return (
    <ul className={`flex gap-2 ${className}`}>
      {[{ label: "WhatsApp", href: whatsapp }, ...list].map((social) => (
        <li key={social.label}>
          <a href={social.href} {...newTab} aria-label={social.label} className={`flex size-12 items-center justify-center transition-[transform,background-color] hover:-translate-y-1 ${round ? "rounded-full border border-current" : ""}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden className={round ? "size-5" : "size-7"}>{shapes[social.label]}</svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
