// src/components/ServiceCard.jsx
import { useState } from "react";

export default function ServiceCard({ service }) {
  const [booked, setBooked] = useState(false);

  return (
    <div className="glass-card rounded-3xl overflow-hidden group hover:shadow-2xl hover:shadow-teal-100 transition-all duration-300 hover:-translate-y-1 border border-transparent hover:border-teal-200">
      <div className="relative overflow-hidden h-52">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
        <div className="absolute top-3 left-3 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-2xl flex items-center justify-center text-xl shadow-md">
          {service.icon}
        </div>
        <div className="absolute bottom-3 right-3 bg-orange-500 text-white font-black text-lg px-3 py-1 rounded-xl shadow-lg">
          {service.price}
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <p className="text-xs font-semibold text-teal-500 uppercase tracking-wider mb-1">{service.petType}</p>
            <h3 className="font-bold text-gray-800 text-base leading-tight group-hover:text-teal-600 transition-colors">
              {service.name}
            </h3>
          </div>
          <span className="bg-teal-50 text-teal-600 text-xs font-semibold px-2 py-1 rounded-lg whitespace-nowrap ml-2">
            ⏱ {service.duration}
          </span>
        </div>

        <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-2">{service.description}</p>

        <button
          onClick={() => setBooked(true)}
          className={`w-full py-2.5 rounded-xl font-bold text-sm transition-all duration-300 ${
            booked
              ? "bg-teal-500 text-white"
              : "bg-gradient-to-r from-teal-400 to-teal-600 text-white hover:shadow-lg hover:shadow-teal-200 hover:scale-105"
          }`}
        >
          {booked ? "✓ Appointment Booked!" : "Book Now →"}
        </button>
      </div>
    </div>
  );
}