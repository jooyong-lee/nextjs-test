// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import NavBar from "@/components/NavBar"; // 아래에서 만들 컴포넌트

export const metadata: Metadata = {
  title: "Next.js 16 Sample",
  description: "Next.js 16 / App Router 샘플 프로젝트",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <header style={{ padding: "1rem", borderBottom: "1px solid #e5e5e5" }}>
          <h1>Next.js 16 샘플</h1>
          <NavBar />
        </header>
        <main style={{ padding: "1rem" }}>{children}</main>
        <footer style={{ padding: "1rem", borderTop: "1px solid #e5e5e5" }}>
          <small>© 2025 Next.js 16 Demo</small>
        </footer>
      </body>
    </html>
  );
}
