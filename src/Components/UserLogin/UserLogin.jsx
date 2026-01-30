import { useState } from "react";
import './UserLogin.css'
import Navbar from "../Navbar/Navbar";
const UserLogin = () => {
  const [username, setUsername] = useState("");
  const [userId, setUserId] = useState("");
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();

      const foundUser = data.find(
        (u) =>
          u.username.toLowerCase() === username.toLowerCase() &&
          u.id === Number(userId)
      );

      if (foundUser) {
        setUser(foundUser);
      } else {
        setError("Invalid username or ID");
      }
    } catch {
      setError("Failed to fetch user data");
    }
  };

  return (
    <div className="main-container">
    <Navbar/>
        <div className="login-container">
    
      {!user ? (
        <>
          <h2>Login</h2>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="number"
            placeholder="User ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />

          <button onClick={handleLogin}>Login</button>

          {error && <p className="error">{error}</p>}
        </>
      ) : (
        <div className="user-card">
          <h2>Welcome, {user.username}</h2>

          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>College Name:</strong> {user.company.name}</p>
          <p>
            <strong>Address:</strong>{" "}
            {user.address.street}, {user.address.city}
          </p>

          <button onClick={() => setUser(null)}>Logout</button>
        </div>
      )}
    </div>
    </div>
  );
};

export default UserLogin;
