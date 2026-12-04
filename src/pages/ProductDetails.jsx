import { useParams, Link } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { productId } = useParams();
  const { addToCart } = useCart();

  const product = products.find(
    item => item.id === Number(productId)
  );

  if (!product) {
    return (
      <section className="container">
        <h2>Product Not Found</h2>
        <Link to="/products" className="view-btn">
          Back to Products
        </Link>
      </section>
    );
  }

  return (
    <section className="container details">
      <img src={product.image} alt={product.name} />

      <div className="details-info">
        <h2>{product.name}</h2>

        <p className="category">
          Category: {product.category}
        </p>

        <h3>
          ₹{product.price.toLocaleString("en-IN")}
        </h3>

        <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <Link to="/cart" className="view-btn">
          Go to Cart
        </Link>
      </div>
    </section>
  );
}

export default ProductDetails;