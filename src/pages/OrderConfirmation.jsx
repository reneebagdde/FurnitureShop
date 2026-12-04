import { Link, Navigate } from "react-router-dom";

function OrderConfirmation() {
  let order = null;

  try {
    order = JSON.parse(localStorage.getItem("lastOrder"));
  } catch {
    order = null;
  }

  if (!order) {
    return <Navigate to="/" replace />;
  }

  return (
    <section className="container confirmation">
      <div className="success-icon">✓</div>

      <h1>Order Placed Successfully!</h1>

      <p>Thank you for shopping with Furniture Shop.</p>

      <h3>Order ID: {order.id}</h3>

      <div className="confirmation-box">
        <h3>Order Summary</h3>

        {order.items.map(item => (
          <div className="confirmation-item" key={item.id}>
            <span>
              {item.name} × {item.quantity}
            </span>

            <strong>
              ₹{(item.price * item.quantity).toLocaleString("en-IN")}
            </strong>
          </div>
        ))}

        <hr />

        <h3>
          Total: ₹{order.total.toLocaleString("en-IN")}
        </h3>

        <p>Payment: {order.payment}</p>
        <p>Order Date: {order.date}</p>
      </div>

      <div className="confirmation-box">
        <h3>Shipping Details</h3>

        <p>{order.customer.name}</p>
        <p>{order.customer.address}</p>

        <p>
          {order.customer.city} - {order.customer.pincode}
        </p>

        <p>Phone: {order.customer.phone}</p>
        <p>Email: {order.customer.email}</p>
      </div>

      <Link to="/" className="view-btn">
        Continue Shopping
      </Link>
    </section>
  );
}

export default OrderConfirmation;