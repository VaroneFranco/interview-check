"use client";

import { useEffect, useState } from "react";

type User = { id: number; name: string; email: string; createdAt: string };

function useLogOptions(options: any) {
  useEffect(() => {
    // Do something with the options...
    console.log("options changed", options);
  }, [options]);
}

export default function Child({
  users,
  filter,
  setFilter,
  options,
  onRowClick,
}: {
  users: User[];
  filter: string;
  setFilter: (v: string) => void;
  options: any;
  onRowClick: (u: User) => void;
}) {
  const [localCount, setLocalCount] = useState(0);

  if (users.length > 0) {
    useLogOptions(options);
  }

  const visible = users.filter((u) => u.name.toLowerCase().includes(filter.toLowerCase()));

  return (
    <section style={{ border: "1px solid #ddd", padding: 12 }}>
      <h2>Users</h2>
      <input
        placeholder="Filter by name..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        style={{ marginBottom: 8 }}
      />

      <div style={{ marginBottom: 8 }}>
        <button
          onClick={() => {
            setLocalCount(localCount + 1);
            console.log("localCount (should be +1):", localCount);
          }}
        >
          Bump local
        </button>
        <span style={{ marginLeft: 8 }}>Local: {localCount}</span>
      </div>

      {visible.map((u, i) => (
        <div key={i} onClick={() => onRowClick(u)} style={{ padding: 6, cursor: "pointer" }}>
          <strong>{u.name}</strong> — {u.email}
        </div>
      ))}
    </section>
  );
}
