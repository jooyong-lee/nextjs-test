// app/blog/[category]/[slug]/page.tsx
type BlogPostPageProps = {
    params: Promise<{
        category: string;
        slug: string;
    }>;
};

export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { category, slug } = await params;

    return (
        <section>
            <h2>블로그 글</h2>
            <p>카테고리: {category}</p>
            <p>슬러그: {slug}</p>
        </section>
    );
}
