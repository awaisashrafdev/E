"use client";
import { useEffect, useState } from "react";

export default function SaleEnd() {
  const endDate = new Date("2025-08-01T00:00:00");

  const getTimeLeft = () => {
    const now = new Date();
    const dif = endDate.getTime() - now.getTime();

    if (dif <= 0) {
      return { days: 0, hours: 0, min: 0, sec: 0 };
    }

    return {
      days: Math.floor(dif / (1000 * 60 * 60 * 24)),
      hours: Math.floor((dif / (1000 * 60 * 60)) % 24),
      min: Math.floor((dif / (1000 * 60)) % 60),
      sec: Math.floor((dif / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(getTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="text-center py-6">
      <div>
        <div>
          <div className="text-2xl font-volkhov text-left">
            Deals Of The Month
          </div>
          <p className="text-sm  text-left  font-light  mt-10 mb-10 ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe
            laboriosam illo magni corporis perferendis veritatis maiores
            laudantium officiis, in iusto itaque.
          </p>
          <button className=" text-base  ml-10 bg-black text-white  rounded-xl px-14 py-3  ">
            Buy Now
          </button>
        </div>
      </div>
      <h2 className="text-2xl font-semibold mb-6 text-black mt-10">
        Hurry, Before It’s Too Late!
      </h2>

      <div className="flex justify-center gap-6">
        <div className="text-center">
          <div className="text-4xl bg-white text-black px-2 py-2 rounded font-orbitron shadow-md">
            {String(timeLeft.days).padStart(2, "0")}
          </div>
          <div className="mt-2 text-sm text-black uppercase">Days</div>
        </div>

        <div className="text-center">
          <div className="text-4xl bg-white text-black px-2 py-2 rounded font-orbitron shadow-md">
            {String(timeLeft.hours).padStart(2, "0")}
          </div>
          <div className="mt-2 text-sm text-black uppercase">Hours</div>
        </div>

        <div className="text-center">
          <div className="text-4xl bg-white text-black px-2 py-2 rounded font-orbitron shadow-md">
            {String(timeLeft.min).padStart(2, "0")}
          </div>
          <div className="mt-2 text-sm text-black uppercase">Minutes</div>
        </div>

        <div className="text-center">
          <div className="text-4xl bg-white text-black px-2 py-2 rounded font-orbitron shadow-md">
            {String(timeLeft.sec).padStart(2, "0")}
          </div>
          <div className="mt-2  text-black uppercase">Seconds</div>
        </div>
      </div>
    </div>
  );
}
