import { products, users } from "../data/data";

const Home = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const totalProducts = products.length;
  const totalUsers = users.length;

  const avgProductRating = (
    products.reduce((acc, p) => acc + p.rating, 0) / totalProducts
  ).toFixed(1);

  const avgUserRating = (
    users.reduce((acc, u) => acc + u.rating, 0) / totalUsers
  ).toFixed(1);

  return (
    <div>
      <h1>Dashboard</h1>
      <p style={{ color: "#aaa", marginBottom: "30px" }}>
        Welcome back, {user?.name || "Admin"} 👋
      </p>

      {/* STATS CARDS */}
      <div style={styles.grid}>
        <div style={styles.card}>
          <h2>{totalProducts}</h2>
          <p>Total Products</p>
        </div>

        <div style={styles.card}>
          <h2>{totalUsers}</h2>
          <p>Total Users</p>
        </div>

        <div style={styles.card}>
          <h2>{avgProductRating} ⭐</h2>
          <p>Avg Product Rating</p>
        </div>

        <div style={styles.card}>
          <h2>{avgUserRating} ⭐</h2>
          <p>Avg User Rating</p>
        </div>
      </div>

      {/* QUICK INFO */}
      <div style={styles.infoBox}>
        <h3>Quick Info</h3>
        <p>✔ Products & Users data loaded from static file</p>
        <p>✔ Filters & Pagination implemented</p>
        <p>✔ Authentication using LocalStorage</p>
      </div>
    </div>
  );
};

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "20px",
    marginBottom: "40px",
  },
  card: {
    background: "#0b1020",
    padding: "30px",
    borderRadius: "12px",
    textAlign: "center",
  },
  infoBox: {
    background: "#0f172a",
    padding: "20px",
    borderRadius: "10px",
  },
};

export default Home; 