export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <section style={{ display: "flex", minHeight: "100%" }}>
            <aside
                style={{
                    width: 200,
                    background: "#eee",
                    padding: 16,
                }}
            >
                ✅ 대시보드 사이드바
            </aside>

            <div style={{ flex: 1, padding: 16 }}>{children}</div>
        </section>
    );
}
