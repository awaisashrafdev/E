"use client";
const users = [
  {
    image: "/lena (1).png",
    name: "Shiny Dress",
    brand: "Al Karam",
    price: "$95.50",
    hipe: "Almost Sold Out",
    rating: "/stars.png",
    rew: "(4.1k) Customer Reviews",
  },
  {
    image: "/lena (2).png",
    name: "Long Dress",
    brand: "Al Karam",
    price: "$95.50",
    hipe: "Almost Sold Out",
    rating: "/stars.png",
    rew: "(4.1k) Customer Reviews",
  },
  {
    image: "/Images (2).png",
    name: "Full Sweater",
    brand: "Al Karam",
    price: "$95.50",
    hipe: "Almost Sold Out",
    rating: "/stars.png",
    rew: "(4.1k) Customer Reviews",
  },
  {
    image: "/Images (3).png",
    name: "White Dress",
    brand: "Al Karam",
    price: "$95.50",
    hipe: "Almost Sold Out",
    rating: "/stars.png",
    rew: "(4.1k) Customer Reviews",
  },
  {
    image: "/Images (4).png",
    name: "Colorful Dress",
    brand: "Al Karam",
    price: "$95.50",
    hipe: "Almost Sold Out",
    rating: "/stars.png",
    rew: "(4.1k) Customer Reviews",
  },
  {
    image: "/Images (5).png",
    name: "White Shirt",
    brand: "Al Karam",
    price: "$95.50",
    hipe: "Almost Sold Out",
    rating: "/stars.png",
    rew: "(4.1k) Customer Reviews",
  },
];

export default function Product() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 p-6 md:mx-40 ">
      {users.map(({ image, name, brand, price, hipe, rating, rew }) => (
        <div className=" border-amber-50 shadow-xl rounded-2xl ">
          {" "}
          <div className="m-4">
            <img
              src={image}
              alt={name}
              className="  mb-4  rounded border-remove"
            />
            <div className="flex flex-row  justify-between">
              <h1 className="text-xl font-normal">{name}</h1>
              <img src={rating} alt={name} className="w-[95px] h-[19px] mt-2" />
            </div>
            <h1 className="mt-1 text-[12px] font-extralight">{brand}</h1>
            <h1 className="mt-4 mb-4 text-[12px]">{rew}</h1>
            <div className="flex flex-row  justify-between mt-2 mb-2">
              <h1 className="text-2xl font-poppins">{price}</h1>
              <h1 className="text-[12px] text-red-500 mt-2">{hipe}</h1>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
