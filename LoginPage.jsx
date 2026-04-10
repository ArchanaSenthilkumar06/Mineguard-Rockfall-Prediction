import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/admin");
    } catch (err) {
      alert("Login failed!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 p-8">
      <div className="bg-gray-800 p-8 rounded-xl w-full max-w-md">
        <h1 className="text-3xl font-bold text-white mb-6 text-center">MineGuard Login</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="admin@mineguard.ai"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 mb-4 bg-gray-700 text-white rounded-lg"
            required
          />
          <input
            type="password"
            placeholder="admin123"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 mb-6 bg-gray-700 text-white rounded-lg"
            required
          />
          <button 
            type="submit" 
            disabled={loading}
            className="w-full p-3 bg-green-600 text-white rounded-lg font-bold"
          >
            {loading ? "Loading..." : "Login"}
          </button>
        </form>
        <p className="text-xs text-gray-400 mt-4 text-center">
          admin@mineguard.ai / admin123
        </p>
      </div>
    </div>
  );
}
