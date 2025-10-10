import { useEffect, useState } from "react";
import { UserCard } from "./UserChild";

export function User() {
  let [users, setUsers] = useState([]);
  let [loading, setLoading] = useState(true);
  let [error, setError] = useState(null);
  let [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch users");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((er) => {
        setError(er.message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    document.body.style.background =
      "linear-gradient(135deg, #1e3c72, #2a5298)";
    document.body.style.minHeight = "100vh";
    document.body.style.margin = 0;
    document.body.style.fontFamily = "Segoe UI, sans-serif";
    document.body.style.color = "#fff";

    return () => {
      document.body.style.background = "";
    };
  }, []);

  let filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading)
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px", color: "#e0e0e0" }}>
        Loading users...
      </h2>
    );
  if (error)
    return (
      <h2
        style={{
          color: "#ff6b6b",
          fontWeight: "400",
          textAlign: "center",
          marginTop: "50px",
        }}
      >
        ⚠ {error}
      </h2>
    );

  return (
    <>
      <div
        style={{
          textAlign: "center",
          padding: "40px 20px 20px",
          marginBottom: "20px",
        }}
      >
        <h1
          style={{
            color: "#f7f9fc",
            marginBottom: "20px",
            fontSize: "2rem",
            fontWeight: "700",
            letterSpacing: "1px",
          }}
        >
          User Profiles
        </h1>

        <input
          type="text"
          placeholder="🔍 Search users by name..."
          onChange={(e) => setSearch(e.target.value)}
          value={search}
          style={{
            padding: "12px 16px",
            borderRadius: "10px",
            border: "1px solid #ccc",
            width: "70%",
            maxWidth: "360px",
            outline: "none",
            fontSize: "1rem",
            backgroundColor: "#f8f9fa",
            color: "#333",
            boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
            transition: "all 0.3s ease",
          }}
          onFocus={(e) => (e.target.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)")}
          onBlur={(e) => (e.target.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)")}
        />
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "flex-start",
          gap: "16px",
          padding: "0 30px 50px",
        }}
      >
        {filteredUsers.length > 0 ? (
          filteredUsers.map((u) => (
            <UserCard
              key={u.id}
              name={u.name}
              email={u.email}
              city={u.address.city}
            />
          ))
        ) : (
          <p
            style={{
              textAlign: "center",
              color: "#ffdddd",
              fontSize: "1.4rem",
              fontWeight: "600",
              marginTop: "40px",
            }}
          >
            No users found.
          </p>
        )}
      </div>
    </>
  );
}
