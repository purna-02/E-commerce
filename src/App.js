import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    payment: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="container">
      <div className="left">
        <h1>E-Commerce Checkout</h1>

        <input
          type="text"
          placeholder="Full Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          placeholder="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="text"
          placeholder="Address"
          name="address"
          value={formData.address}
          onChange={handleChange}
        />

        <h3>Select Payment Method</h3>

        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="payment"
              value="Card"
              onChange={handleChange}
            />
            Card
          </label>

          <label>
            <input
              type="radio"
              name="payment"
              value="UPI"
              onChange={handleChange}
            />
            UPI
          </label>
        </div>

        <button>
          Place Order
        </button>
      </div>

      <div className="right">
        <h2>Order Summary</h2>

        <div className="product">
          <p>Product 1</p>
          <p>₹999</p>
        </div>

        <div className="product">
          <p>Product 2</p>
          <p>₹499</p>
        </div>

        <hr />

        <h3>Total: ₹1498</h3>
      </div>
    </div>
  );
}

export default App;