import { notFound } from "next/navigation";
import { BrandFooter } from "@/components/brand/BrandFooter";
import { site } from "@/config/site";

export default function BrandLayout({ children }: { children: React.ReactNode }) {
  if (!site.showCars) notFound();
  return (
    <div data-theme="cars" className="bg-(--bg) text-(--fg)">
      <main id="main">{children}</main>
      <BrandFooter brand="cars" />
    </div>
  );
}
