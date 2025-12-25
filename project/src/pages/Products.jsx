import { useState } from "react";
import {
  products,
  brands,
  categories,
  priceRanges,
} from "../data/data";

const Products = () => {
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState(priceRanges[0]);

  const filteredProducts = products.filter((p) => {
    const brandMatch = brand ? p.brand === brand : true;
    const categoryMatch = category ? p.category === category : true;
    const priceMatch =
      p.price >= price.min && p.price <= price.max;

    return brandMatch && categoryMatch && priceMatch;
  });

  return (
    <div>
      <h1>Products</h1>
      <p style={{ color: "#aaa", marginBottom: "20px" }}>
        Browse and filter products ({filteredProducts.length} products)
      </p>

      {/* FILTERS */}
      <div style={styles.filterBox}>
        <div>
          <label>Brand</label>
          <select onChange={(e) => setBrand(e.target.value)}>
            <option value="">All Brands</option>
            {brands.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Category</label>
          <select onChange={(e) => setCategory(e.target.value)}>
            <option value="">All Categories</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        <div>
          <label>Price Range</label>
          <select
            onChange={(e) =>
              setPrice(priceRanges[e.target.value])
            }
          >
            {priceRanges.map((p, i) => (
              <option key={i} value={i}>
                {p.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <div style={styles.grid}>
        {filteredProducts.map((p) => (
          <div key={p.id} style={styles.card}>
            <img src={p.image} style={styles.image} />
            <h3>{p.name}</h3>
            <p style={{ color: "#aaa" }}>{p.category}</p>
            <p style={{ fontWeight: "bold" }}>₹{p.price}</p>
            <p>⭐ {p.rating}</p>
            <button style={styles.btn}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  filterBox: {
    background: "#0f172a",
    padding: "20px",
    borderRadius: "10px",
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginBottom: "30px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
  },
  card: {
    background: "#0b1020",
    padding: "15px",
    borderRadius: "10px",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  btn: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    background: "#fff",
    border: "none",
    cursor: "pointer",
    borderRadius: "6px",
  },
};

export default Products;