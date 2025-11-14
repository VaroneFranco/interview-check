
"use server";

import { query } from "../lib/db";

let inMemoryAudit: string[] = [];

export async function insertLog(message: string) {
  if (!inMemoryAudit.find(msg => msg == message)) inMemoryAudit.push(message);

  console.log("Logs inserted so far: ", inMemoryAudit);
  await query(`INSERT INTO logs(message) VALUES ('${message}')`);
  return { ok: true };
}

export async function getUsersUnsafe() {
  const rows = await query("SELECT id, name, email, created_at AS createdAt FROM users");
  return rows as any[];
}
