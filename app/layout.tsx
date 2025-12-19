// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Next.js 16 Sample",
  description: "Next.js 16 / App Router Sample Project",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        style={{
          display: "flex",
          minHeight: "100vh",
          backgroundColor: "var(--background)",
        }}
        suppressHydrationWarning
      >
        <Sidebar />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          <header
            style={{
              padding: "1rem 2rem",
              borderBottom: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              backgroundColor: "rgba(255, 255, 255, 0.8)", // Semi-transparent for potential blur effect
              backdropFilter: "blur(8px)",
              position: "sticky",
              top: 0,
              zIndex: 10,
            }}
          >
            <h1 style={{ fontSize: "1.125rem", fontWeight: 600 }}>Dashboard Overview</h1>
            <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
              {/* Placeholder for user profile or actions */}
              <div style={{ width: "2rem", height: "2rem", borderRadius: "50%", background: "var(--muted)" }}></div>
            </div>
          </header>
          <main style={{ padding: "2rem", flex: 1, overflowY: "auto" }}>
            <div style={{ maxWidth: "1200px", margin: "0 auto" }}>{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
