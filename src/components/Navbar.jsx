import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#111315]/70 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <h1 className="logo text-2xl text-white cursor-pointer">
    <span className="text-teal-400">⬢</span> Quantum
</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 text-gray-300 font-medium">
          <li>
            <a href="#home" className="hover:text-teal-400 duration-300">
              Home
            </a>
          </li>

          <li>
            <a href="#about" className="hover:text-teal-400 duration-300">
              About
            </a>
          </li>

          <li>
            <a href="#services" className="hover:text-teal-400 duration-300">
              Services
            </a>
          </li>

          <li>
            <a href="#contact" className="hover:text-teal-400 duration-300">
              Contact
            </a>
          </li>

          <button className="bg-white text-black px-6 py-2 rounded-full hover:scale-105 hover:bg-gray-200 duration-300 font-semibold">
            Login
          </button>
        </ul>

        {/* Mobile Button */}
        <button
          className="md:hidden text-3xl text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#111315] border-t border-white/10">
          <ul className="flex flex-col text-center py-4 gap-5">

            <li>
              <a href="#home" onClick={() => setMenuOpen(false)}>
                Home
              </a>
            </li>

            <li>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                About
              </a>
            </li>

            <li>
              <a href="#services" onClick={() => setMenuOpen(false)}>
                Services
              </a>
            </li>

            <li>
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                Contact
              </a>
            </li>

            <button className="mx-auto bg-white text-black rounded-full px-5 py-2 rounded-lg hover:scale-105 hover:bg-gray-200 duration-300">
              Login
            </button>

          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;