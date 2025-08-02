"use client";
import { useState } from "react";

const images = ["/image.png", "/image (1).png", "/image (2).png"];

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const getIndex = (offset: number) => {
    return (currentIndex + offset) % images.length;
  };

  return (
    <div className="w-full h-[500px] flex items-center justify-center relative overflow-hidden">
      <div className="flex items-end justify-center gap-6 transition-all duration-500">
        {[0, 1, 2].map((offset, i) => {
          const index = getIndex(offset);
          const size =
            i === 0
              ? "w-72 h-[400px]"
              : i === 1
              ? "w-56 h-[350px]"
              : "w-40 h-[300px]";
          const zIndex = 10 - i;

          return (
            <div
              key={index}
              className={`relative transition-all duration-500 rounded-xl overflow-hidden shadow-xl ${size} z-${zIndex}`}
            >
              <img
                src={images[index]}
                alt={`Image ${index}`}
                className="w-full h-full object-cover"
              />
            </div>
          );
        })}
      </div>

      {/* Navigation Button */}
      <button
        onClick={nextSlide}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white rounded-full p-2 shadow-md hover:scale-110 transition"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-6 h-6 text-black"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>
    </div>
  );
}
