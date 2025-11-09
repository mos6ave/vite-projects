import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);

    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md p-4 flex justify-between items-center transition">
      <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">MySite</h1>

      <div className="flex gap-6 text-lg">
        <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400 dark:text-white">Home</Link>
        <Link to="/about" className="hover:text-blue-600 dark:hover:text-blue-400 dark:text-white">About</Link>
        <Link to="/contact" className="hover:text-blue-600 dark:hover:text-blue-400 dark:text-white">Contact</Link>
      </div>

      <button
        onClick={toggleDarkMode}
        className="px-3 py-2 border rounded-lg text-sm dark:text-white dark:border-gray-600"
      >
        {darkMode ? "☀  light" : "🌙 dark"}
      </button>
    </nav>
  );
}