import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login({ email, password });
      navigate("/dashboard");
    } catch {
      alert("Invalid login credentials");
    }
  };

  return (
    <div className="min-h-screen page-bg flex items-center justify-center px-4">
      <div className="w-full max-w-md p-8 rounded-3xl border border-slate-700/50 bg-slate-900/80 backdrop-blur-xl shadow-[0_0_60px_rgba(34,211,238,0.35)]">
        <h1 className="text-2xl font-bold text-center mb-6">
          Login <span className="text-cyan-400">Form</span>
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-slate-300">User name / Email</label>
            <input
              type="email"
              placeholder="example@mail.com"
              className="neon-input mt-1"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="text-xs text-slate-300">Password</label>
            <input
              type="password"
              placeholder="********"
              className="neon-input mt-1"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-full bg-cyan-400 text-slate-900 font-semibold shadow-[0_0_25px_rgba(34,211,238,0.9)] hover:shadow-[0_0_35px_rgba(34,211,238,1)] transition"
          >
            Login
          </button>
        </form>

        <div className="text-xs text-center mt-6 text-slate-400">
          Don&apos;t have an account?{" "}
          <Link to="/register" className="text-cyan-400 hover:underline">
            Register
          </Link>
        </div>
      </div>
    </div>
  );
}
