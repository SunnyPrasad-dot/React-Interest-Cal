import React from "react";

export function UserCard({ name, email, city }) {
  const cardStyle = {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "16px",
    width: "260px",
    margin: "12px",
    backgroundColor: "#1f1f3a",
    boxShadow: "0 4px 10px rgba(0, 0, 0, 0.15)",
    color: "#ffffff",
    textAlign: "left",
    transition: "all 0.3s ease",
    cursor: "pointer",
  };

  const titleStyle = {
    fontSize: "1.3rem",
    fontWeight: "700",
    color: "#6dd5fa",
    marginBottom: "10px",
  };

  const textStyle = {
    fontSize: "0.95rem",
    marginBottom: "6px",
    color: "#e0e0e0",
  };

  const labelStyle = {
    color: "#a0c4ff",
    fontWeight: "600",
  };

  return (
    <div
      style={cardStyle}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow = "0 6px 18px rgba(0, 0, 0, 0.25)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.15)";
      }}
    >
      <div style={titleStyle}>{name}</div>
      <div style={textStyle}>
        <span style={labelStyle}>Email: </span>{email}
      </div>
      <div style={textStyle}>
        <span style={labelStyle}>City: </span>{city}
      </div>
    </div>
  );
}
