// ✅ Next.js 15/16 스타일
type PostPageProps = {
    params: Promise<{ id: string }>;
};

export default async function PostPage(props: PostPageProps) {
    const { id } = await props.params;

    return (
        <section>
            <h2>Post 상세 페이지</h2>
            <p>현재 URL의 id는: {id}</p>
        </section>
    );
}
