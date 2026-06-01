import React, { useState } from "react";
import "./App.css";

function App() {
  const [success, setSuccess] = useState("");

  const handleOrder = () => {
    setSuccess("Order Placed Successfully!");
  };

  return (
    <div className="container">
      <div className="left">
        <h1>E-Commerce Checkout</h1>

        <input type="text" placeholder="Full Name" />

        <input type="email" placeholder="Email" />

        <input type="text" placeholder="Address" />

        <h3>Select Payment Method</h3>

        <div className="radio-group">
          <label>
            <input type="radio" name="payment" />
            Card
          </label>

          <label>
            <input type="radio" name="payment" />
            UPI
          </label>
        </div>

        <button onClick={handleOrder}>
          Place Order
        </button>

        {success && <h2>{success}</h2>}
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