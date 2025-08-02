export default function Instagram() {
  const images = [
    { src: "/insta (6).png", height: 350 },
    { src: "/insta (5).png", height: 250 },
    { src: "/insta (4).png", height: 350 },
    { src: "/insta (3).png", height: 260 },
    { src: "/insta (2).png", height: 350 },

    { src: "/insta (1).png", height: 280 },
  ];

  return (
    <div className="mt-28 w-full">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold mb-10">Follow Us On Instagram</h1>
        <p className="font-extralight text-sm mt-2 text-gray-500 mb-10">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque
          duis <br className="hidden md:inline" />
          ultrices sollicitudin aliquam sem. Scelerisque duis ultrices
          sollicitudin
        </p>
      </div>

      <div className="flex justify-center ml-10  overflow-x-auto scrollbar-hide">
        {images.map((img, index) => (
          <img
            key={index}
            src={img.src}
            alt={`Instagram ${index}`}
            className="object-cover  shadow-md"
            style={{ height: `${img.height}px`, width: "auto" }}
          />
        ))}
      </div>
    </div>
  );
}
