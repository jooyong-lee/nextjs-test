// app/page.tsx
import Link from "next/link";

async function getServerTime() {
  return new Date().toISOString();
}

export default async function HomePage() {
  const serverTime = await getServerTime();

  return (
    <div>
      <h2>메인 페이지</h2>
      <p>Next.js 16 + App Router 기반 샘플입니다.</p>

      <section style={{ marginTop: "1rem" }}>
        <h3>Server Component에서 계산한 시간</h3>
        <p>{serverTime}</p>
      </section>

      <section style={{ marginTop: "1rem" }}>
        <h3>링크</h3>
        <ul>
          <li>
            <Link href="/about">/about 페이지로 이동</Link>
          </li>
          <li>
            <Link href="/posts/1">/posts/1 (동적 라우팅) 예제</Link>
          </li>
          <li>
            <Link href="/api/hello">/api/hello (Route Handler) 호출</Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
