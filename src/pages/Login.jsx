import { useState } from "react";
import useAuth from "../context/useAuth";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [name, setName] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = () => {
    if (name.trim()) {
      login(name);
      navigate("/profile");
    }
  };

  return (
    <div className="page">
      <h1>Login</h1>
      <input
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
