import React, { useState, useEffect } from "react";
import "../App.css";

export  function ReactApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const [products, setProducts] = useState([]);
  const [productName, setProductName] = useState("");
  const [editingIndex, setEditingIndex] = useState(-1);

  // Check persistent login
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) setIsLoggedIn(true);
  }, []);

  // Login form handlers
  const handleUserChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const { name, email, password } = user;
    if (!name || !email || !password) {
      setError("All fields are required.");
      return;
    }
    localStorage.setItem("user", JSON.stringify(user));
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
  };

  // Product handlers
  const handleAddProduct = () => {
    if (!productName) return;
    if (editingIndex >= 0) {
      let updated = [...products];
      updated[editingIndex] = productName;
      setProducts(updated);
      setEditingIndex(-1);
    } else {
      setProducts([...products, productName]);
    }
    setProductName("");
  };

  const handleEditProduct = (index) => {
    setProductName(products[index]);
    setEditingIndex(index);
  };

  const handleDeleteProduct = (index) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      {!isLoggedIn ? (
        <form className="login-form" onSubmit={handleLogin}>
          <h2>Login</h2>
          {error && <p className="error">{error}</p>}
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={user.name}
            onChange={handleUserChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={user.email}
            onChange={handleUserChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={user.password}
            onChange={handleUserChange}
          />
          <button type="submit">Login</button>
        </form>
      ) : (
        <div className="product-page">
          <h1>Product Management</h1>
          <div className="product-input">
            <input
              type="text"
              placeholder="Enter product name"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
            <button onClick={handleAddProduct}>
              {editingIndex >= 0 ? "Update" : "Add"}
            </button>
          </div>
          <ul className="product-list">
            {products.map((prod, index) => (
              <li key={index}>
                {prod}
                <div>
                  <button onClick={() => handleEditProduct(index)}>✏️</button>
                  <button onClick={() => handleDeleteProduct(index)}>🗑️</button>
                </div>
              </li>
            ))}
          </ul>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      )}
    </div>
  );
}
