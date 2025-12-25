import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("No user found. Please sign up first.");
      navigate("/signup");
      return;
    }

    if (
      storedUser.email === email &&
      storedUser.password === password
    ) {
      localStorage.setItem("isAuth", "true");
      alert("Login successful!");
      navigate("/home");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Welcome back</h2>
        <p>Sign in to continue</p>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="auth-row">
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <span style={{ cursor: "pointer" }}>Forgot password?</span>
        </div>

        <button onClick={handleLogin}>Sign In</button>

        <div className="auth-footer">
          Don’t have an account?{" "}
          <span
            style={{ color: "#fff", cursor: "pointer" }}
            onClick={() => navigate("/signup")}
          >
            Sign up
          </span>
        </div>
      </div>
    </div>
  );
};

export default Login;