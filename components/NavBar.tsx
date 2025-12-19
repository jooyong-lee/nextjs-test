// components/NavBar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavBar() {
    const pathname = usePathname();

    const linkStyle = (path: string): React.CSSProperties => ({
        marginRight: "1rem",
        fontWeight: pathname === path ? "bold" : "normal",
        textDecoration: pathname === path ? "underline" : "none",
    });

    return (
        <nav style={{ marginTop: "0.5rem" }}>
            <Link href="/" style={linkStyle("/")}>
                Home
            </Link>
            <Link href="/about" style={linkStyle("/about")}>
                About
            </Link>
            <Link href="/posts/1/comments/1" style={linkStyle("/posts")}>
                Post 1
            </Link>
            <Link href="/posts/2" style={linkStyle("/posts/2")}>
                Post 2
            </Link>
            <Link href="/blog/tech/nextjs" style={linkStyle("/blog/tech/nextjs")}>
                Blog Post
            </Link>
            <Link href="/docs/1/2/3" style={linkStyle("/docs/1/2/3")}>
                Docs
            </Link>
        </nav>
    );
}
