import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-[#f8f7f3] shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="px-5 font-bold-2 text-4xl">
          Lilac Template
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10 text-sm font-medium">

          <Link to="/blog" className="relative group overflow-hidden">
            Blog
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black transition-all duration-300 group-hover:w-full"></span>
          </Link>

          <Link to="/contact" className="relative group overflow-hidden">
            Contact
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black transition-all duration-300 group-hover:w-full"></span>
          </Link>

        </div>

        {/* Mobile Button */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-xl">
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-6 flex flex-col gap-4 text-sm">

          <Link
            onClick={() => setOpen(false)}
            to="/blog"
            className="hover:translate-x-2 transition-all duration-300"
          >
            Blog
          </Link>

          <Link
            onClick={() => setOpen(false)}
            to="/contact"
            className="hover:translate-x-2 transition-all duration-300"
          >
            Contact
          </Link>

        </div>
      </div>
    </nav>
  );
}
