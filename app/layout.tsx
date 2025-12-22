// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";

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
          color: "var(--foreground)",
        }}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Sidebar />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
            <header
              className="sticky top-0 z-10 flex items-center justify-between border-b border-border px-8 py-4 backdrop-blur-md"
              style={{
                backgroundColor: "var(--header-bg)",
              }}
            >
              <h1 style={{ fontSize: "1.125rem", fontWeight: 600 }}>Dashboard Overview</h1>
              <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                <ThemeToggle />
                {/* Placeholder for user profile or actions */}
                <div style={{ width: "2rem", height: "2rem", borderRadius: "50%", background: "var(--muted)" }}></div>
              </div>
            </header>
            <main style={{ padding: "2rem", flex: 1, overflowY: "auto" }}>
              <div style={{ maxWidth: "1200px", margin: "0 auto" }}>{children}</div>
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html >
  );
}
