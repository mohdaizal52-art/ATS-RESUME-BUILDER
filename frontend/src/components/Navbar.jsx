import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { logout, user } = useAuth();
  const { theme, setTheme, themes } = useTheme();
  const navigate = useNavigate();
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/dashboard" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-fuchsia-500 flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-105 transition-transform">
              AI
            </div>
            <span className="text-lg font-bold text-white tracking-tight">
              RESUME <span className="text-slate-400 font-light">PRO</span>
            </span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="relative" ref={menuRef}>
              <button 
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 transition-all group"
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-fuchsia-500 to-cyan-400 shadow-inner" />
                <span className="text-xs font-medium text-slate-300 hidden sm:block">
                  {user.name || "Account"}
                </span>
                <svg 
                  className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="19 9l-7 7-7-7" />
                </svg>
              </button>

              {isOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-2 animate-in fade-in zoom-in duration-200">
                  <div className="px-3 py-2 border-b border-slate-800 mb-2">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Interface Theme</p>
                  </div>
                  <div className="grid grid-cols-1 gap-1 mb-2">
                    {themes.map(t => (
                      <button 
                        key={t}
                        onClick={() => { setTheme(t); setIsOpen(false); }}
                        className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs capitalize transition-colors ${theme === t ? 'bg-cyan-500/10 text-cyan-400 font-medium' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
                      >
                        {t}
                        {theme === t && (
                          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                        )}
                      </button>
                    ))}
                  </div>
                  <div className="h-px bg-slate-800 my-1 mx-2" />
                  <button 
                    onClick={handleLogout} 
                    className="w-full flex items-center gap-2 px-3 py-2.5 text-xs text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
