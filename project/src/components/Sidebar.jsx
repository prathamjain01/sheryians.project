import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isAuth");
    navigate("/login");
  };

  return (
    <div style={styles.sidebar}>
      <h2 style={styles.logo}>Dashboard</h2>

      <NavLink
  to="/home"
  style={({ isActive }) => ({
    ...styles.link,
    color: isActive ? "#fff" : "#aaa",
    fontWeight: isActive ? "bold" : "normal",
  })}
 >

</NavLink>

      <NavLink to="/users" style={styles.link}>
        Users
      </NavLink>

      <NavLink to="/products" style={styles.link}>
        Products
      </NavLink>

      <button onClick={handleLogout} style={styles.logout}>
        Logout
      </button>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "220px",
    height: "100vh",
    background: "#0b1020",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  logo: {
    marginBottom: "20px",
  },
  link: {
    color: "#ccc",
    textDecoration: "none",
    fontSize: "16px",
  },
  logout: {
    marginTop: "auto",
    padding: "10px",
    cursor: "pointer",
  },
};

export default Sidebar;