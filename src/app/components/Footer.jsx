"use client";
import { useSelector } from "react-redux";

const Footer = () => {
  const theme = useSelector((state) => state.theme.mode);

  return (
    <footer
      className={`py-8 transition-colors duration-300 ${
        theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-800 text-white"
      }`}
    >
      <div className="container mx-auto px-4 text-center">
        <p>&copy; 2025 Brew & Bean Coffee Shop. All rights reserved.</p>
        <p className="mt-2 text-gray-400">
          Made with ❤️ and lots of ☕ with Muhammad Musabbir
        </p>
      </div>
    </footer>
  );
};

export default Footer;
