import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// The way from a business page to the main website
export function BackToMain() {
  return (
    <Link href="/" title="Go to Ask Middleman" className="back-main group">
      <Image src="/placeholders/avatar.webp" alt="" width={40} height={40} className="size-9 rounded-full" />
      <span className="font-semibold">Ask Middleman</span>
      <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </Link>
  );
}
