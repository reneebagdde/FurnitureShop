import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: ""
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (Object.values(form).some(value => !value.trim())) {
      setError("Please fill in all the fields.");
      return;
    }

    if (!/^[\w.%+-]+@[\w.-]+\.[a-zA-Z]{2,}$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const phoneNumber = form.phone.trim();

    if (!/^[6-9][0-9]{9}$/.test(phoneNumber)) {
    setError("Invalid phone number! Please enter exactly 10 digits.");
    return;
    }

    if (!/^[0-9]{6}$/.test(form.pincode)) {
      setError("Enter a valid 6-digit PIN code.");
      return;
    }

    const order = {
      id: "ORD" + Date.now(),
      customer: form,
      items: [...cart],
      total: cartTotal,
      payment: "Cash on Delivery",
      date: new Date().toLocaleDateString("en-IN")
    };

    try {
      localStorage.setItem("lastOrder", JSON.stringify(order));

      clearCart();

      navigate("/order-confirmation");
    } catch {
      setError("Unable to save order. Please try again.");
    }
  };

  if (cart.length === 0) {
    return (
      <section className="container empty-cart">
        <h2>Your Cart is Empty</h2>
        <Link to="/products" className="view-btn">
          Continue Shopping
        </Link>
      </section>
    );
  }

  return (
    <section className="container checkout">
      <h2 className="section-title">Checkout</h2>

      <form onSubmit={handleSubmit}>
        <h3>Shipping Information</h3>

        <input type="text" name="name" placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input type="email" name="email" placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />

       <input
      type="tel"
      name="phone"
      placeholder="10 Digit Phone Number"
      value={form.phone}
      onChange={(e) => {
      const value = e.target.value.replace(/\D/g, "");

      if (value.length <= 10) {
      setForm({ ...form, phone: value });
      }
      }}
      minLength={10}
      maxLength={10}
      pattern="[6-9][0-9]{9}"
      title="Enter a valid 10-digit mobile number."
      required
      />

        <textarea name="address" placeholder="Full Shipping Address"
          value={form.address}
          onChange={handleChange}
          required
        />

        <input type="text" name="city" placeholder="City"
          value={form.city}
          onChange={handleChange}
          required
        />

        <input type="text" name="pincode" placeholder="6 Digit PIN Code"
          value={form.pincode}
          onChange={handleChange}
          maxLength="6" required
        />

        <h3>Payment Method</h3>

        <div className="payment-option">
          <input type="radio" checked readOnly />
          <label>Cash on Delivery (COD)</label>
        </div>

        <div className="checkout-total">
          <h3>
            Total Amount: ₹{cartTotal.toLocaleString("en-IN")}
          </h3>
        </div>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="checkout-btn">
          Place Order
        </button>
      </form>
    </section>
  );
}

export default Checkout;