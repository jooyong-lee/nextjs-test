// app/docs/[...slug]/page.tsx
type DocsPageProps = {
    params: Promise<{ slug: string[] }>;
};

export default async function DocsPage({ params }: DocsPageProps) {
    const segments = (await params).slug ?? [];

    return (
        <section>
            <h2>Docs 페이지</h2>
            <p>경로 세그먼트:</p>
            <pre>{JSON.stringify(segments, null, 2)}</pre>
        </section>
    );
}
