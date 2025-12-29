import React from "react";
import { useTheme } from "../Context/Theme/ThemeContext";
import { Youtube } from "lucide-react";

const Footer = () => {
  const { theme } = useTheme();

  const isDark = theme === "dark";

  return (
    <footer
      className={`${
        isDark ? "bg-black border-pink-900/40" : "bg-white border-pink-100"
      } border-t transition-colors duration-300`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <h3
            className={`text-lg font-bold bg-gradient-to-r from-pink-500 to-pink-600 bg-clip-text text-transparent -ml-5`}
          >
            Made with ❤️ by Rawan Mahmoud
          </h3>

          <p
            className={`${isDark ? "text-gray-500" : "text-gray-600"} text-sm`}
          >
            © 2025 Rawan Mahmoud. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;