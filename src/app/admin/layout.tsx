import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "The Serenity Spa - Admin Portal",
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0d1117",
        color: "#e6edf3",
      }}
    >
      {children}
    </div>
  );
}
