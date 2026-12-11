import type { ReactNode } from "react";
import { requireAdminSession } from "@/lib/admin-session";
import Navbar from "./components/navbar";
import { Sidebar } from "./components/sidebar";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdminSession();

  return (
    <div className="flex min-h-full">
      <div className="hidden w-1/6 flex-col md:flex">
        <Sidebar />
      </div>
      <div className="w-full">
        <Navbar />
        <main className="relative pt-10 md:pl-10 md:pr-8">{children}</main>
      </div>
    </div>
  );
}
