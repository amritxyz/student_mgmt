import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-slate-200 bg-white/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto h-14 px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-slate-800 font-semibold tracking-tight hover:text-slate-600 transition">
          Student MGMT
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link to="/login" className="text-slate-600 hover:text-slate-900 transition">
            Login
          </Link>

          <Link to="/signup" className="bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-md transition">
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}
