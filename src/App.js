import React, { useState } from "react";
import "./App.css";

const sampleProducts = [
  { id: 1, name: "Laptop", category: "Electronics", price: 60000, image: "https://www.creativefabrica.com/wp-content/uploads/2020/06/15/Laptop-With-Windows-Logo-Icon-Graphics-4361564-1-1-580x435.jpg" },
  { id: 2, name: "Shirt", category: "Clothing", price: 1200, image:"https://www.creativefabrica.com/wp-content/uploads/2019/05/Shirt-icon-by-hellopixelzstudio-1-580x386.png" },
  { id: 3, name: "Phone", category: "Electronics", price: 25000, image: "https://www.creativefabrica.com/wp-content/uploads/2024/08/01/Halloween-Phone-Mockup-Device-Mockup-Graphics-102976547-6-580x389.png" },
  { id: 4, name: "Shoes", category: "Clothing", price: 2000, image: "https://www.creativefabrica.com/wp-content/uploads/2024/04/20/Shoes-clipart-fashion-planner-clipart-Graphics-95863442-1-1-580x387.jpeg" },
];

function App() {
  const [cart, setCart] = useState(
    JSON.parse(localStorage.getItem("cart")) || []
  );
  const [filter, setFilter] = useState("All");

  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);
    let updatedCart;
    if (exists) {
      updatedCart = cart.map((item) =>
        item.id === product.id ? { ...item, qty: item.qty + 1 } : item
      );
    } else {
      updatedCart = [...cart, { ...product, qty: 1 }];
    }
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const removeFromCart = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const updateQty = (id, qty) => {
    if (qty < 1) return;
    const updatedCart = cart.map((item) =>
      item.id === id ? { ...item, qty } : item
    );
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const filteredProducts =
    filter === "All"
      ? sampleProducts
      : sampleProducts.filter((p) => p.category === filter);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">🛒 E-Commerce Catalog</h1>

        {/* Filter */}
        <div className="filters">
          {["All", "Electronics", "Clothing"].map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${filter === cat ? "active" : ""}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products */}
        <h2 className="section-title">Products</h2>
         <div className="product-grid">
         {filteredProducts.map((p) => (
        <div className="product-card">
  <img src={p.image} alt={p.name} className="product-image" />
  <h3>{p.name}</h3>
  <p>{p.category}</p>
  <p className="price">₹{p.price}</p>
  <button className="add-btn" onClick={() => addToCart(p)}>
    Add to Cart
  </button>
</div>
 ))}
 </div>
       

        {/* Cart */}
        <h2 className="section-title">Your Cart</h2>
        {cart.length === 0 ? (
          <p className="empty">Cart is empty.</p>
        ) : (
          <div className="cart">
            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div>
                  <h3>{item.name}</h3>
                  <p>
                    {item.category} | {item.price}
                  </p>
                  <div className="qty-control">
                    <button onClick={() => updateQty(item.id, item.qty - 1)}>
                      -
                    </button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, item.qty + 1)}>
                      +
                    </button>
                  </div>
                </div>
                <div>
                 <p className="subtotal">₹{(item.price * item.qty).toFixed(2)}</p>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
           <div className="cart-total">Total: ₹{total.toFixed(2)}</div>

          </div>
        )}
      </div>
    </div>
  );
}

export default App;
