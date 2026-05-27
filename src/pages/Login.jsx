import { useState } from "react";
import { useNavigate } from "react-router-dom";


function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {
    if (user === "admin" && pass === "123") {
      localStorage.setItem("auth", "true");
      navigate("/");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <h2>Welcome Back </h2>
        <p className="subtitle">Login to your dashboard</p>

        <input
          type="text"
          placeholder="Username"
          value={user}
          onChange={(e) => setUser(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

       

      </div>

    </div>
  );
}

export default Login;