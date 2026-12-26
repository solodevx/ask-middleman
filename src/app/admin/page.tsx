import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Dashboard } from "@/components/admin/Dashboard";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminPage() {
  // Open only while it is view only with sample data
  if (process.env.NODE_ENV === "production" && !site.adminViewOnly) notFound();
  return <Dashboard />;
}
