export default function PostsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <div
                style={{
                    padding: 12,
                    marginBottom: 12,
                    background: "#cceeff",
                }}
            >
                ✅ Posts 전용 상단 필터 영역
            </div>

            {children}
        </>
    );
}
