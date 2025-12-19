"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Sidebar() {
    const pathname = usePathname();
    // isCollapsed represents the "Pinned" state. 
    // false = Pinned Open (default), true = Unpinned (Collapsed)
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isHovering, setIsHovering] = useState(false);

    // Determine visual state
    // Expanded if: Not Collapsed (Pinned) OR Hovering
    const isExpanded = !isCollapsed || isHovering;

    // Simple Outline Icons (20x20)
    const Icons = {
        Home: () => (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
        ),
        About: () => (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>
        ),
        Blog: () => (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" /><polyline points="14 2 14 8 20 8" /><path d="M16 13H8" /><path d="M16 17H8" /><path d="M10 9H8" /></svg>
        ),
        Dashboard: () => (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1" /><rect width="7" height="5" x="14" y="3" rx="1" /><rect width="7" height="9" x="14" y="12" rx="1" /><rect width="7" height="5" x="3" y="16" rx="1" /></svg>
        ),
        Docs: () => (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" /></svg>
        ),
        Posts: () => (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></svg>
        ), // Inbox/Posts icon
    };

    const menuItems = [
        { name: "Home", path: "/", icon: <Icons.Home /> },
        { name: "About", path: "/about", icon: <Icons.About /> },
        { name: "Blog", path: "/blog/tech/nextjs", icon: <Icons.Blog /> },
        { name: "Dashboard", path: "/dashboard", icon: <Icons.Dashboard /> },
        { name: "Docs", path: "/docs/1/2/3", icon: <Icons.Docs /> },
        { name: "Posts", path: "/posts/1", icon: <Icons.Posts /> },
    ];

    // Constants for widths to ensure consistency between spacer and sidebar
    const WIDTH_EXPANDED = "240px";
    const WIDTH_COLLAPSED = "70px";

    // 1. The Fixed Sidebar Styles
    const sidebarStyle: React.CSSProperties = {
        width: isExpanded ? WIDTH_EXPANDED : WIDTH_COLLAPSED,
        backgroundColor: "var(--sidebar-bg)",
        borderRight: "1px solid var(--sidebar-border)",
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
        transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.3s ease",
        position: "fixed",
        left: 0,
        top: 0,
        height: "100vh",
        zIndex: 50,
        padding: "1rem",
        boxShadow: isCollapsed && isHovering ? "4px 0 24px rgba(0,0,0,0.1)" : "none",
        // Fix for ghosting/artifacts
        overflow: "hidden",
        backfaceVisibility: "hidden",
        transform: "translateZ(0)",
    };

    // 2. The Spacer Styles
    const spacerStyle: React.CSSProperties = {
        width: isCollapsed ? WIDTH_COLLAPSED : WIDTH_EXPANDED,
        minWidth: isCollapsed ? WIDTH_COLLAPSED : WIDTH_EXPANDED,
        height: "100vh",
        transition: "width 0.3s cubic-bezier(0.4, 0, 0.2, 1), min-width 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        flexShrink: 0,
    };

    const linkStyle = (path: string): React.CSSProperties => {
        const isActive =
            path === "/" ? pathname === "/" : pathname.startsWith(path);

        return {
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            padding: "0.5rem 0.75rem",
            borderRadius: "var(--radius)",
            backgroundColor: isActive ? "var(--muted)" : "transparent",
            color: isActive ? "var(--foreground)" : "var(--muted-foreground)",
            textDecoration: "none",
            fontWeight: isActive ? 600 : 500,
            transition: "all 0.2s ease",
            cursor: "pointer",
            justifyContent: isExpanded ? "flex-start" : "center",
            whiteSpace: "nowrap",
            overflow: "hidden",
        };
    };

    const buttonStyle: React.CSSProperties = {
        background: "transparent",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        color: "var(--muted-foreground)",
        cursor: "pointer",
        padding: "0.25rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "2rem",
        height: "2rem",
        transition: "all 0.2s",
    };

    return (
        <>
            <div style={spacerStyle} aria-hidden="true" />
            <aside
                style={sidebarStyle}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
            >
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: isExpanded ? "space-between" : "center",
                        marginBottom: "2rem",
                        padding: "0 0.25rem",
                        height: "2rem",
                    }}
                >
                    {isExpanded && (
                        <span
                            style={{
                                fontWeight: 700, // Bold
                                fontSize: "1rem", // 16px
                                letterSpacing: "-0.025em",
                                animation: "fadeIn 0.3s ease",
                            }}
                        >
                            Workspace
                        </span>
                    )}
                    <button
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        style={buttonStyle}
                        className="hover:bg-muted"
                        aria-label={isCollapsed ? "Pin sidebar" : "Unpin sidebar"}
                        title={isCollapsed ? "Pin Sidebar" : "Unpin Sidebar"}
                    >
                        {isCollapsed ? (
                            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8.84182 3.13514C9.04327 3.32401 9.05348 3.64042 8.86462 3.84188L5.43521 7.49991L8.86462 11.1579C9.04327 11.3594 9.04327 11.6758 8.84182 11.8647C8.64036 12.0535 8.32394 12.0433 8.13508 11.8419L4.38508 7.84188C4.20477 7.64955 4.20477 7.35027 4.38508 7.15794L8.13508 3.15794C8.32394 2.95648 8.64036 2.94628 8.84182 3.13514Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" transform="rotate(180 7.5 7.5)"></path>
                            </svg>
                        ) : (
                            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M8.84182 3.13514C9.04327 3.32401 9.05348 3.64042 8.86462 3.84188L5.43521 7.49991L8.86462 11.1579C9.05348 11.3594 9.04327 11.6758 8.84182 11.8647C8.64036 12.0535 8.32394 12.0433 8.13508 11.8419L4.38508 7.84188C4.20477 7.64955 4.20477 7.35027 4.38508 7.15794L8.13508 3.15794C8.32394 2.95648 8.64036 2.94628 8.84182 3.13514Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path>
                            </svg>
                        )}
                    </button>
                </div>

                <nav style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            href={item.path}
                            style={linkStyle(item.path)}
                            title={!isExpanded ? item.name : undefined}
                        >
                            <span style={{ fontSize: "1.2rem", display: "flex", minWidth: "20px", justifyContent: "center", alignItems: "center" }}>
                                {item.icon}
                            </span>
                            <span
                                style={{
                                    opacity: isExpanded ? 1 : 0,
                                    width: isExpanded ? "auto" : 0,
                                    transition: isExpanded
                                        ? "opacity 0.2s ease 0.1s" // Delay text appearance slightly
                                        : "opacity 0.1s ease, width 0s linear 0.1s", // Delay width collapse
                                    whiteSpace: "nowrap",
                                    overflow: "hidden",
                                }}
                            >
                                {item.name}
                            </span>
                        </Link>
                    ))}
                </nav>
            </aside>
        </>
    );
}
