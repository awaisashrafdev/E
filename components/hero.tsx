"use client";
export default function Hero() {
  return (
    <section id="hero">
      <div className="container mx-auto mt-12 ">
        <div
          className="grid grid-cols-1
sm:grid sm:grid-cols-3 sm:mx-60 gap-6 "
        >
          <div className="bg-[#E0E0E0]">
            <img src="/image 2 28.png" alt="" />
          </div>

          <div>
            <img src="/images.png" alt="" />
            <img src="/text, button.png" alt="" />
            <img src="/images (1).png" alt="" />
          </div>

          <div className="bg-[#E0E0E0]">
            <img src="/image 227.png" alt="" />
          </div>
        </div>

        <div className="flex flex-row gap-16 justify-center  mt-16 mb-10">
          <img src="/logo.png" alt="" className="h-6" />
          <img src="/logo (1).png" alt="" className="h-6" />
          <img src="/logo (2).png" alt="" className="h-6" />
          <img src="/logo (3).png" alt="" className="h-6" />
          <img src="/logo (4).png" alt="" className="h-6" />
        </div>
      </div>
    </section>
  );
}
