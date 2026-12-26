import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Dashboard } from "@/components/admin/Dashboard";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function AdminPage() {
  // Stays closed on the live site until the login is built
  if (process.env.NODE_ENV === "production") notFound();
  return <Dashboard />;
}
