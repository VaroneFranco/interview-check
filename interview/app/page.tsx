"use client";

import { useEffect, useRef, useState } from "react";
import Child from "../components/Child-answer";
import { insertLog, getUsers } from "./actions";

type User = { id: number; name: string; email: string; createdAt: string };

export default function Page() {
  const [filter, setFilter] = useState<string>("");

  const options = {
    pageSize: 50,
    ordering: { by: "createdAt", dir: "desc" },
  };
  const onRowClick = (u: User) => console.log("Clicked", u);

  const searchTextRef = useRef<string>("");

  const [count, setCount] = useState(0);

  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch("/api/public")
      .then((r) => r.json())
      .then((data) => setUsers(data || []))
      .finally(() => setLoading(false));
  }, []);

  const handleIncrement = async () => {
    setCount(count + 1);

    console.log("count should now be +1: ", count);

    try {
      await insertLog("User clicked increment: " + count);
    } catch (e) {
      console.error("insertLog failed:", e);
    }
  };

  const handleUsers = async () => {
    const list = await getUsers();
    alert("Users loaded: " + list.length);
  };

  const filteredUsers = users
    .filter((u) =>
      (u.name + u.email)
        .toLowerCase()
        .includes(searchTextRef.current.toLowerCase())
    )
    .sort((a, b) => (a.createdAt > b.createdAt ? -1 : 1));

  return (
    <main style={{ padding: 24 }}>
      <h1>Dashboard</h1>

      <div style={{ marginBottom: 12 }}>
        <input
          placeholder="Search..."
          onChange={(e) => {
            searchTextRef.current = e.target.value;
          }}
        />
        <button onClick={handleIncrement}>Increment</button>
        <button onClick={handleUsers}>Load users</button>
        <div>Counter: {count}</div>
      </div>

      {loading ? <p>Loading...</p> : null}

      <Child
        filter={filter}
        setFilter={setFilter}
        users={filteredUsers}
        options={options}
        onRowClick={onRowClick}
      />
    </main>
  );
}
