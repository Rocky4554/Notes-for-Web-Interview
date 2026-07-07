import React, { useEffect, useState } from "react";

const usersData = [
  { id: 1, name: "Raunak Kumar" },
  { id: 2, name: "Aman Sharma" },
  { id: 3, name: "Priya Gupta" },
  { id: 4, name: "Rahul Verma" },
];

export default function UserSearch() {
  const [search, setSearch] = useState("");
  const [filteredUsers, setFilteredUsers] = useState(usersData);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true); // Start loader on each type

    const delayDebounce = setTimeout(() => {
      const filtered = usersData.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase())
      );

      setFilteredUsers(filtered);
      setLoading(false); // Stop loader
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [search]);

  return (
    <div style={{ width: "300px", margin: "auto" }}>
      <h2>User Search</h2>

      <input
        type="text"
        placeholder="Search users..."
        style={{
          width: "100%",
          padding: "8px",
          marginBottom: "10px",
        }}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Loader UI */}
      {loading && <p style={{ color: "blue" }}>Loading...</p>}

      {!loading && filteredUsers.length === 0 && <p>No results found</p>}

      {!loading &&
        filteredUsers.map((user) => (
          <div
            key={user.id}
            style={{
              padding: "10px",
              background: "#eee",
              marginBottom: "6px",
              borderRadius: "6px",
            }}
          >
            {user.name}
          </div>
        ))}
    </div>
  );
}
