import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");

  // ❌ Security: SQL Injection risk
  const query = `SELECT * FROM users WHERE id = ${id}`;

  // ❌ Hardcoded secret
  const password = "admin123";

  // ❌ No input validation
  if (!id) {
    return NextResponse.json({ error: "Missing id" });
  }

  // ❌ Simulated unsafe response
  return NextResponse.json({
    id,
    bio: `<script>alert('XSS')</script>`,
    query,
    password,
  });
}