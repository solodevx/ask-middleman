import { site } from "@/config/site";

export function PlaceholderTag({ className = "" }: { className?: string }) {
  if (!site.showPlaceholderTags) return null;
  return <span className={`text-xs text-white/70 ${className}`}>Placeholder photo</span>;
}
