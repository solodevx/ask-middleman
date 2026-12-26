import { SiteHeader } from "@/components/site/SiteHeader";

export default function BrandsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-3 focus:text-ink">Skip to the page</a>
      <SiteHeader />
      {children}
    </>
  );
}
