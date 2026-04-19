// src/components/ScrollToTop.jsx
import { useState, useEffect } from "react";

export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Scroll to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed bottom-24 right-6 w-12 h-12 bg-orange-500 text-white rounded-2xl shadow-lg flex items-center justify-center text-xl hover:bg-orange-600 hover:scale-110 transition-all duration-300 z-40 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 pointer-events-none"
        }`}
        aria-label="Scroll to top"
      >
        ↑
      </button>

      {/* WhatsApp floating button */}
      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-12 h-12 bg-green-500 text-white rounded-2xl shadow-lg flex items-center justify-center text-2xl hover:bg-green-600 hover:scale-110 transition-all duration-300 z-40"
        aria-label="WhatsApp"
      >
        💬
      </a>
    </>
  );
}