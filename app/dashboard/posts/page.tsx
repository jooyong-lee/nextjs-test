import Link from "next/link";

export default function PostsPage() {
    return (
        <>
            <h2>📝 게시글 목록</h2>

            <ul>
                <li>
                    <Link href="/dashboard/posts/1">Post 1</Link>
                </li>
                <li>
                    <Link href="/dashboard/posts/2">Post 2</Link>
                </li>
            </ul>
        </>
    );
}
