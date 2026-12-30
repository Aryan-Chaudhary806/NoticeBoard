
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { API_ENDPOINTS } from "../../service/api";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(API_ENDPOINTS.login, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      // Check the actual backend response
      console.log("LOGIN API RESPONSE:", data);

      if (!response.ok) {
        throw new Error(
          data.message || data.error || "Invalid email or password."
        );
      }

      // Handle common response structures
      const payload = data.data || data;

      const user =
        payload.user ||
        data.user ||
        payload;

      // Get role from the user or response
      let roleValue =
        user.role ||
        user.roleName ||
        user.userRole ||
        payload.role ||
        data.role;

      // Support role objects such as { name: "ADMIN" }
      if (typeof roleValue === "object" && roleValue !== null) {
        roleValue = roleValue.name || roleValue.role;
      }

      const role = String(roleValue || "")
        .toUpperCase()
        .trim();

      console.log("Logged-in user:", user);
      console.log("Detected role:", role);

      // Validate role before saving login information
      if (!["ADMIN", "BOD", "VIEWER", "VIEWERS"].includes(role)) {
        throw new Error(
          `Invalid or missing user role: ${role || "Not provided"}`
        );
      }

      // Store user information
      localStorage.setItem("user", JSON.stringify(user));

      // Store token if provided
      const token = payload.token || payload.accessToken ||
                    data.token || data.accessToken;

      if (token) {
        localStorage.setItem("token", token);
      }

      // Redirect based on role
      switch (role) {
        case "ADMIN":
          navigate("/admin", { replace: true });
          break;

        case "BOD":
          navigate("/bod", { replace: true });
          break;

        case "VIEWER":
        case "VIEWERS":
          navigate("/", { replace: true });
          break;

        default:
          break;
      }

    } catch (err) {
      console.error("Login error:", err);

      localStorage.removeItem("user");
      localStorage.removeItem("token");

      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="login-header">
          <div className="login-logo">🎓</div>

          <h1>Welcome Back</h1>
          <p>College Notice Board</p>
          <p>Please login to continue</p>
        </div>

        <form onSubmit={handleLogin}>
          <div className="login-field">
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="login-field">
            <label>Password</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && (
            <div className="login-error">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="login-footer">
          <Link to="/">← Back to Notice Board</Link>
        </div>

      </div>
    </div>
  );
}

export default Login;
