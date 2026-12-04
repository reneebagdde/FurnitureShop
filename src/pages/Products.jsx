import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

function Products() {
  const [category, setCategory]= useState("All");
  const [maxPrice, setMaxPrice]= useState(50000);

  const filteredProducts= products.filter(product => {
    const categoryMatch=
      category=== "All" || product.category=== category;

    const priceMatch= product.price <= maxPrice;

    return categoryMatch && priceMatch;
  });

  return (
    <section className="container">
      <h2 className="section-title">Our Furniture Collection</h2>

      <div className="filters">
        <div>
          <label>Category: </label>

          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Living Room">Living Room</option>
            <option value="Dining">Dining</option>
            <option value="Bedroom">Bedroom</option>
            <option value="Office">Office</option>
            <option value="Storage">Storage</option>
          </select>
        </div>

        <div>
          <label>
            Maximum Price: ₹{maxPrice.toLocaleString("en-IN")}
          </label>

          <input type="range"
            min="3000"
            max="50000"
            step="1000"
            value={maxPrice}
            onChange={e => setMaxPrice(Number(e.target.value))}
          />
        </div>
      </div>

      <p className="results-count">
        Showing {filteredProducts.length} products
      </p>

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))
        ) : (
          <p>No products found. Try changing the filters.</p>
        )}
      </div>
    </section>
  );
}

export default Products;