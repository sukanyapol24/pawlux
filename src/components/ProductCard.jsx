// src/components/ProductCard.jsx
import { useState } from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="glass-card rounded-3xl overflow-hidden group hover:shadow-2xl hover:shadow-orange-100 transition-all duration-300 hover:-translate-y-1">
      <Link to={`/products/${product.id}`}>
        <div className="relative overflow-hidden h-52">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          {product.badge && (
            <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
              {product.badge}
            </span>
          )}
          <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-gray-600 text-xs font-semibold px-2 py-1 rounded-full">
            {product.petType}
          </span>
        </div>
      </Link>

      <div className="p-5">
        <p className="text-xs font-semibold text-teal-500 uppercase tracking-wider mb-1">{product.category}</p>
        <Link to={`/products/${product.id}`}>
          <h3 className="font-bold text-gray-800 mb-2 leading-tight hover:text-orange-500 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Stars */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={`text-sm ${i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-200"}`}>★</span>
          ))}
          <span className="text-xs text-gray-400 ml-1">({product.reviews})</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-2xl font-black text-orange-500">${product.price}</span>
          <button
            onClick={handleAdd}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${
              added
                ? "bg-teal-500 text-white scale-95"
                : "bg-orange-500 hover:bg-orange-600 text-white hover:shadow-lg hover:shadow-orange-200 hover:scale-105"
            }`}
          >
            {added ? "✓ Added!" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}