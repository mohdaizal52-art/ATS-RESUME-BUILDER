import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await register(form);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen page-bg flex items-center justify-center text-slate-100">
      <div className="relative w-[90%] max-w-md z-10">
        {/* Neon Gradient Wrapper */}
        <div className="relative rounded-[32px] bg-gradient-to-tr from-fuchsia-500 via-slate-800 to-cyan-400 p-[2px] shadow-[0_0_50px_rgba(34,211,238,0.45)]">
          {/* Inner Glass Card */}
          <div className="rounded-[30px] bg-slate-900/95 px-8 py-10">
            <h1 className="text-2xl font-semibold text-center mb-6">
              Create <span className="text-cyan-400">Account</span>
            </h1>

            {error && (
              <div className="mb-4 text-xs text-rose-400 bg-rose-950/60 border border-rose-700/70 rounded-lg px-3 py-2">
                {error}
              </div>
            )}

            <form onSubmit={submitHandler} className="space-y-5">
              {/* Name */}
              <div className="space-y-1">
                <label className="text-xs text-slate-300">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="neon-input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-xs text-slate-300">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="neon-input"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>

              {/* Password */}
              <div className="space-y-1">
                <label className="text-xs text-slate-300">Password</label>
                <input
                  type="password"
                  placeholder="Create a password"
                  className="neon-input"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  required
                  minLength={6}
                />
              </div>

              {/* Neon Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="mt-3 w-full rounded-full py-2.5 text-sm font-semibold bg-cyan-400 text-slate-900 shadow-[0_0_25px_rgba(34,211,238,0.9)] hover:shadow-[0_0_40px_rgba(34,211,238,1)] hover:-translate-y-[1px] active:translate-y-0 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? "Creating Account..." : "Register"}
              </button>
            </form>

            {/* Bottom Links */}
            <div className="mt-5 space-y-1 text-[11px] text-center">
              <p>
                Already have an account?{" "}
                <Link to="/login" className="text-pink-400 hover:underline">
                  Click Here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
