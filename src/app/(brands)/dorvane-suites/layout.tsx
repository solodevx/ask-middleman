import { BrandFooter } from "@/components/brand/BrandFooter";

export default function BrandLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-theme="stay" className="bg-(--bg) text-(--fg)">
      <main id="main">{children}</main>
      <BrandFooter brand="stay" />
    </div>
  );
}
