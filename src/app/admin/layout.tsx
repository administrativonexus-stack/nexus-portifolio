import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin — Nexus",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#f5f2ed]">
      {children}
    </div>
  );
}
