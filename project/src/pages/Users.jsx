import { useState } from "react";
import { users, userRatings } from "../data/data";

const Users = () => {
  const [rating, setRating] = useState(userRatings[0]);

  const filteredUsers = users.filter(
    (u) => u.rating >= rating.min && u.rating <= rating.max
  );

  return (
    <div>
      <h1>Users</h1>
      <p style={{ color: "#aaa", marginBottom: "20px" }}>
        Manage and filter users ({filteredUsers.length} users)
      </p>

      {/* FILTER */}
      <div style={styles.filterBox}>
        <div>
          <label>User Rating</label>
          <select
            onChange={(e) =>
              setRating(userRatings[e.target.value])
            }
          >
            {userRatings.map((r, i) => (
              <option key={i} value={i}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div style={styles.grid}>
        {filteredUsers.map((u) => (
          <div key={u.id} style={styles.card}>
            <img src={u.avatar} style={styles.avatar} />
            <h3>{u.name}</h3>
            <p>⭐ {u.rating}</p>
            <p>{u.email}</p>
            <p>{u.phone}</p>
            <p>{u.totalOrders} orders</p>
            <p style={{ color: "#aaa" }}>
              Joined {u.joined}
            </p>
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
    marginBottom: "30px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
  },
  card: {
    background: "#0b1020",
    padding: "20px",
    borderRadius: "10px",
  },
  avatar: {
    width: "70px",
    height: "70px",
    borderRadius: "50%",
    marginBottom: "10px",
  },
};

export default Users;