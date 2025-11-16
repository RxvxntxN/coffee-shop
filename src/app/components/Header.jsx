"use client";

import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme, setTheme } from "@/app/Redux/themeSlice";
import { setFavorites } from "@/app/Redux/favoriteSlice";
import { Heart, Sun, Moon, Menu, X, Coffee } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const theme = useSelector((state) => state.theme.mode);
  const favorites = useSelector((state) => state.favorites.items);
  const dispatch = useDispatch();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      dispatch(setTheme(savedTheme));
    }

    const savedFavorites = localStorage.getItem("favorites");
    if (savedFavorites) {
      dispatch(setFavorites(JSON.parse(savedFavorites)));
    }
  }, [dispatch]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);

    if (element) {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - 80;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    } else if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    setIsMenuOpen(false);
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "menu", label: "Menu" },
    { id: "about", label: "About" },
    { id: "testimonials", label: "Testimonials" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header
      className={`fixed w-full z-50 transition-colors duration-300 ${
        theme === "dark"
          ? "bg-gray-900 text-white"
          : "bg-white text-gray-900 shadow-md"
      }`}
    >
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2 text-2xl font-bold">
            <Coffee className="h-8 w-8 text-amber-600" />
            <span>Brew & Bean</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="hover:text-amber-600 transition-colors duration-200 font-medium py-2 px-3 rounded-lg"
              >
                {item.label}
              </button>
            ))}

            <div className="flex items-center space-x-2 ml-4">
              <Heart className="h-5 w-5 text-amber-600 fill-current" />
              <span className="font-semibold">{favorites.length}</span>
            </div>

            <button
              onClick={() => dispatch(toggleTheme())}
              className={`p-2 rounded-full transition-colors duration-200 ${
                theme === "dark"
                  ? "bg-gray-700 hover:bg-gray-600"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </button>
          </div>

          <div className="flex md:hidden items-center space-x-4">
            <div className="flex items-center space-x-2 mr-4">
              <Heart className="h-5 w-5 text-amber-600 fill-current" />
              <span className="font-semibold">{favorites.length}</span>
            </div>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div
            className={`md:hidden mt-4 pb-4 transition-all duration-300 rounded-lg ${
              theme === "dark" ? "bg-gray-800" : "bg-gray-50"
            }`}
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left py-3 px-4 hover:bg-amber-600 hover:text-white transition-colors duration-200 font-medium"
              >
                {item.label}
              </button>
            ))}
            <div className="px-4 py-3 border-t border-gray-300 dark:border-gray-700">
              <button
                onClick={() => dispatch(toggleTheme())}
                className="flex items-center space-x-2 w-full text-left py-2"
              >
                {theme === "dark" ? (
                  <>
                    <Sun className="h-5 w-5" />
                    <span>Switch to Light Mode</span>
                  </>
                ) : (
                  <>
                    <Moon className="h-5 w-5" />
                    <span>Switch to Dark Mode</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
