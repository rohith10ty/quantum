function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">

        <div>
          <h2 className="logo text-2xl text-white mb-3">
          <span className="text-teal-400">⬢</span> Quantum
          </h2>

          <p className="mt-3 text-gray-300">
            Building modern, responsive, and scalable web applications using
            the latest technologies.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li>
              <a href="#home" className="hover:text-teal-400 duration-300 transition">
                Home
              </a>
            </li>

            <li>
              <a href="#about" className="hover:text-teal-400 duration-300 transition">
                About
              </a>
            </li>

            <li>
              <a href="#services" className="hover:text-teal-400 duration-300 transition">
                Services
              </a>
            </li>

            <li>
              <a href="#contact" className="hover:text-teal-400 duration-300 transition">
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-3">
            Contact
          </h3>

          <p>📧 info@quantum.com</p>
          <p className="mt-2">📞 +91 98765 43210</p>
          <p className="mt-2">📍 Hyderabad, India</p>
        </div>

      </div>

      <div className="border-white/10 mt-8 pt-5 text-center text-gray-400">
        © 2026 Quantum. Crafted with React & Tailwind CSS.
      </div>
    </footer>
  );
}

export default Footer;