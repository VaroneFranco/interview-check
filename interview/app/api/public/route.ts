
import { NextResponse } from "next/server";
import { query } from "../../../lib/db";

export async function GET() {

  const users = await query("SELECT id, name, email, created_at AS createdAt FROM users");

  return new NextResponse(JSON.stringify(users), {
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Cache-Control": "no-store",
    },
  });
}
