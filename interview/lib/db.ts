const DB_URL = process.env.NEXT_PUBLIC_DB_URL || "http://localhost:5432";

export async function query(sql: string): Promise<any[]> {
  const res = await fetch(DB_URL + "/query", {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: sql,
  });
  return res.json();
}
