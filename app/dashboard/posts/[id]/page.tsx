type PostDetailProps = {
    params: Promise<{ id: string }>;
};

export default async function PostDetailPage(props: PostDetailProps) {
    const { id } = await props.params;

    return (
        <section>
            <h2>📌 게시글 상세</h2>
            <p>Post ID: {id}</p>
        </section>
    );
}
