// src/components/BlogCard.jsx
import { Link } from "react-router-dom";

export default function BlogCard({ blog }) {
  return (
    <div className="glass-card rounded-3xl overflow-hidden group hover:shadow-2xl hover:shadow-teal-100 transition-all duration-300 hover:-translate-y-1">
      <div className="relative overflow-hidden h-52">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <span className="bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-full">{blog.category}</span>
          <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-medium px-2 py-1 rounded-full">{blog.petType}</span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-bold text-gray-800 mb-2 leading-snug group-hover:text-teal-600 transition-colors line-clamp-2">
          {blog.title}
        </h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-4">{blog.description}</p>

        <div className="flex items-center justify-between text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-teal-400 to-teal-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
              {blog.author[0]}
            </div>
            <span className="font-medium text-gray-600">{blog.author}</span>
          </div>
          <span>{blog.readTime}</span>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs text-gray-400">{blog.date}</span>
          <button className="text-sm font-bold text-teal-500 hover:text-teal-700 flex items-center gap-1 transition-colors group/btn">
            Read More
            <span className="group-hover/btn:translate-x-1 transition-transform duration-200">→</span>
          </button>
        </div>
      </div>
    </div>
  );
}