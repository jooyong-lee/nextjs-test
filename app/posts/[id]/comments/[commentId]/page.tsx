// app/posts/[id]/comments/[commentId]/page.tsx
type CommentPageProps = {
    params: Promise<{ id: string; commentId: string }>;
};

export default async function CommentPage({ params }: CommentPageProps) {
    const { id, commentId } = await params;

    return (
        <section>
            <h2>댓글 상세 페이지</h2>
            <p>게시글 ID: {id}</p>
            <p>댓글 ID: {commentId}</p>
        </section>
    );
}
