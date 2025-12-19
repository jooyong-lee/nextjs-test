// app/api/hello/route.ts
import { NextResponse } from "next/server";

export async function GET() {
    return NextResponse.json({
        message: "Hello from Next.js 16 Route Handler!",
        now: new Date().toISOString(),
    });
}
