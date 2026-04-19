// src/components/PetCard.jsx
import { useState } from "react";

export default function PetCard({ pet }) {
  const [hearted, setHearted] = useState(false);
  const [adopted, setAdopted] = useState(false);

  return (
    <div className="glass-card rounded-3xl overflow-hidden group hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
      <div className="relative overflow-hidden h-60">
        <img
          src={pet.image}
          alt={pet.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Heart button */}
        <button
          onClick={() => setHearted(!hearted)}
          className="absolute top-3 right-3 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-200 shadow-md"
        >
          <span className={`text-lg transition-all duration-300 ${hearted ? "animate-heart" : ""}`}>
            {hearted ? "❤️" : "🤍"}
          </span>
        </button>

        {/* Type badge */}
        <span className={`absolute top-3 left-3 bg-gradient-to-r ${pet.color} text-white text-xs font-bold px-3 py-1 rounded-full shadow-md`}>
          {pet.type}
        </span>

        {/* Name overlay */}
        <div className="absolute bottom-3 left-3">
          <h3 className="text-white font-black text-xl font-display">{pet.name}</h3>
          <p className="text-white/80 text-xs">{pet.breed}</p>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex items-center gap-1 bg-orange-50 rounded-full px-3 py-1">
            <span className="text-xs">🎂</span>
            <span className="text-xs font-semibold text-orange-600">{pet.age}</span>
          </div>
          <div className="flex items-center gap-1 bg-teal-50 rounded-full px-3 py-1">
            <span className="text-xs">{pet.gender === "Male" ? "♂" : pet.gender === "Female" ? "♀" : "◎"}</span>
            <span className="text-xs font-semibold text-teal-600">{pet.gender}</span>
          </div>
        </div>

        <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">{pet.description}</p>

        <button
          onClick={() => setAdopted(true)}
          className={`w-full py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
            adopted
              ? "bg-teal-500 text-white cursor-not-allowed"
              : "bg-gradient-to-r from-orange-400 to-orange-600 text-white hover:shadow-lg hover:shadow-orange-200 hover:scale-105"
          }`}
        >
          {adopted ? "🐾 Application Submitted!" : "Adopt Me 🐾"}
        </button>
      </div>
    </div>
  );
}