import { useState, useEffect } from "react";

export function Useeffectstrat() {
  let [count, setCount] = useState(0);
  let [products, setProducts] = useState([]);

  async function fetchData() {
    let data = await fetch("https://fakestoreapi.com/products");
    let final = await data.json();
    setProducts(final);
  }

  function Delete(index) {
    let newData = [...products];
    newData.splice(index, 1);
    setProducts(newData);
  }

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div
      style={{
        fontFamily: "'Orbitron', sans-serif",
        padding: "20px",
        background: "linear-gradient(135deg, #0d0d0d, #1a1a2e)",
        color: "#f72585",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          marginBottom: "20px",
          textShadow: "0 0 10px #f72585, 0 0 20px #7209b7",
        }}
      >
        ⚡ Cyberpunk Counter : {count} ⚡
      </h1>

      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <button
          onClick={() => setCount((pre) => pre + 1)}
          style={{
            padding: "12px 25px",
            fontSize: "16px",
            borderRadius: "8px",
            border: "2px solid #f72585",
            background: "transparent",
            color: "#f72585",
            cursor: "pointer",
            textShadow: "0 0 8px #f72585",
            boxShadow: "0 0 10px #7209b7, inset 0 0 10px #f72585",
            transition: "0.3s",
          }}
          onMouseOver={(e) => {
            e.target.style.background = "#f72585";
            e.target.style.color = "#0d0d0d";
          }}
          onMouseOut={(e) => {
            e.target.style.background = "transparent";
            e.target.style.color = "#f72585";
          }}
        >
          Increase
        </button>
      </div>

      <h2
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#4cc9f0",
          textShadow: "0 0 10px #4cc9f0, 0 0 20px #4361ee",
        }}
      >
        🚀 Products
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {products.map((item, i) => (
          <div
            key={item.id}
            style={{
              border: "2px solid #3a0ca3",
              borderRadius: "12px",
              padding: "15px",
              textAlign: "center",
              boxShadow:
                "0 0 15px #f72585, 0 0 25px #7209b7, inset 0 0 10px #3a0ca3",
              background:
                "linear-gradient(145deg, rgba(10,10,30,0.9), rgba(40,10,60,0.9))",
              transition: "0.3s",
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "120px",
                height: "120px",
                objectFit: "contain",
                filter: "drop-shadow(0 0 8px #4cc9f0)",
              }}
            />
            <h3 style={{ fontSize: "14px", margin: "10px 0", color: "#f72585" }}>
              {item.title.slice(0, 30)}...
            </h3>
            <p style={{ fontWeight: "bold", color: "#4cc9f0" }}>
              ${item.price}
            </p>
            <button
              onClick={() => Delete(i)}
              style={{
                padding: "8px 16px",
                borderRadius: "6px",
                border: "2px solid #f72585",
                background: "transparent",
                color: "#f72585",
                cursor: "pointer",
                textShadow: "0 0 8px #f72585",
                boxShadow: "0 0 10px #7209b7, inset 0 0 10px #f72585",
                transition: "0.3s",
              }}
              onMouseOver={(e) => {
                e.target.style.background = "#f72585";
                e.target.style.color = "#0d0d0d";
              }}
              onMouseOut={(e) => {
                e.target.style.background = "transparent";
                e.target.style.color = "#f72585";
              }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
