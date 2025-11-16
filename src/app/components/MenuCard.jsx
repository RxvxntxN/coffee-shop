"use client";
import { useSelector, useDispatch } from "react-redux";
import { addToFavorites, removeFromFavorites } from "@/app/Redux/favoriteSlice";
import { Heart, Thermometer, IceCream } from "lucide-react";

const MenuCard = ({ item }) => {
  const theme = useSelector((state) => state.theme?.mode || "light");
  const favorites = useSelector((state) => state.favorites?.items || []);
  const dispatch = useDispatch();

  const isItemFavorite = favorites.some((fav) => fav.id === item.id);

  const handleFavoriteClick = () => {
    if (isItemFavorite) {
      dispatch(removeFromFavorites(item.id));
    } else {
      dispatch(addToFavorites(item));
    }
  };

  const getCoffeeImage = (coffeeName) => {
    const images = {
      espresso:
        "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
      cappuccino:
        "https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
      latte:
        "https://images.unsplash.com/photo-1561047029-3000c68339ca?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
      "iced coffee":
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1769&q=80",
      mocha:
        "https://images.unsplash.com/photo-1632845407875-10b4d85e6bf8?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      americano:
        "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80",
      "cold brew":
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1769&q=80",
      frappuccino:
        "https://images.unsplash.com/photo-1572490122747-3968b75cc699?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80",
    };

    return (
      images[coffeeName.toLowerCase()] ||
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80"
    );
  };

  return (
    <div
      className={`rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl ${
        theme === "dark" ? "bg-gray-700 text-white" : "bg-white text-gray-900"
      }`}
    >
      <div className="h-48 bg-gray-200 overflow-hidden">
        <img
          src={getCoffeeImage(item.name)}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold">{item.name}</h3>
          <button
            onClick={handleFavoriteClick}
            className={`p-2 rounded-full transition-all duration-200 ${
              isItemFavorite
                ? "text-red-500 bg-red-50 dark:bg-red-900/20"
                : "text-gray-400 hover:text-red-500 hover:bg-gray-100 dark:hover:bg-gray-600"
            }`}
          >
            <Heart
              className={`h-5 w-5 ${isItemFavorite ? "fill-current" : ""}`}
            />
          </button>
        </div>
        <div className="flex justify-between items-center mb-3">
          <p className="text-amber-600 font-bold text-lg">{item.price}</p>
          <div className="flex items-center space-x-1">
            {item.category === "Hot" ? (
              <Thermometer className="h-4 w-4 text-red-500" />
            ) : (
              <IceCream className="h-4 w-4 text-blue-500" />
            )}
            <span
              className={`text-sm font-medium ${
                theme === "dark" ? "text-gray-300" : "text-gray-600"
              }`}
            >
              {item.category}
            </span>
          </div>
        </div>
        <button
          className={`w-full py-2 rounded-lg font-semibold transition-colors duration-200 ${
            theme === "dark"
              ? "bg-amber-600 hover:bg-amber-700 text-white"
              : "bg-amber-500 hover:bg-amber-600 text-white"
          }`}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default MenuCard;
