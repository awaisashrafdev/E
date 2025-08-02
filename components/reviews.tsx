import { useState, useEffect } from "react";

export default function Reviews() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const testimonials = [
    {
      image: "/review (1).png",
      text: '"You won\'t regret it! I would like to personally thank you for your outstanding product. Absolutely wonderful!"',
      rating: "★★★★★",
      name: "James K.",
      title: "Traveler",
    },
    {
      image: "/review (2).png",
      text: '"I was looking for. Thank you for making it pleasant and most of all hassle free! All great."',
      rating: "★★★★☆",
      name: "Sharon W.",
    },
    {
      image: "/customer3.jpg",
      text: '"Great service and support. Highly recommend!"',
      rating: "★★★★★",
      name: "John D.",
      title: "Explorer",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 py-10">
      <h2 className="text-4xl font-bold text-gray-800 mb-4">
        This Is What Our Customers Say
      </h2>
      <p className="text-gray-600 mb-12">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque
        dui.
      </p>
      <div className="relative w-full max-w-4xl">
        <div className="flex justify-center items-center space-x-4">
          {testimonials.map((testimonial, index) => {
            const isCenter = index === currentSlide;
            const isLeft =
              (index + testimonials.length - 1) % testimonials.length ===
              currentSlide;
            const isRight = (index + 1) % testimonials.length === currentSlide;

            return (
              <div
                key={index}
                className={`flex-shrink-0 w-122 bg-white shadow-lg rounded-lg p-6 transform transition-all duration-300 ${
                  isCenter
                    ? "scale-100 z-10"
                    : isLeft || isRight
                    ? "scale-75 opacity-70 -translate-x-10"
                    : "hidden"
                }`}
                style={{ zIndex: isCenter ? 10 : isLeft || isRight ? 5 : 0 }}
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={`${testimonial.name}`}
                    className="w-20 h-20 object-cover rounded-lg border-4 border-white shadow-md"
                  />
                  <div>
                    <p className="text-gray-700 text-sm italic">
                      "{testimonial.text}"
                    </p>
                    <div className="text-yellow-500 text-lg mt-2">
                      {testimonial.rating}
                    </div>
                    <p className="text-gray-900 font-bold mt-2">
                      {testimonial.name}
                    </p>
                    {testimonial.title && (
                      <p className="text-gray-600 text-sm">
                        {testimonial.title}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="absolute bottom-[-60px] w-full flex justify-center space-x-4">
          <button
            onClick={prevSlide}
            className="w-8 h-8 bg-white rounded-full shadow-md hover:bg-gray-200 transition-colors"
          >
            ←
          </button>
          <button
            onClick={nextSlide}
            className="w-8 h-8 bg-white rounded-full shadow-md hover:bg-gray-200 transition-colors"
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
