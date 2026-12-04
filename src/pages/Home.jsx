import { Link } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Home() {
  const featuredProducts = products.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <h1>Make Your Home Beautiful</h1>
          <p>Discover stylish furniture that brings
            comfort and elegance to your home.</p>

          <Link to="/products" className="hero-btn">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="container">
        <h2 className="section-title">Featured Products</h2>

        <div className="product-grid">
          {featuredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

        <div className="center">
          <Link to="/products" className="view-btn">
            View All Products
          </Link>
        </div>
      </section>

      <section className="promotion">
        <h2>Special Furniture Collection</h2>
        <p>
          Upgrade your home with our beautiful furniture collection.
        </p>

        <Link to="/products">Explore Collection</Link>
      </section>
    </>
  );
}

export default Home;