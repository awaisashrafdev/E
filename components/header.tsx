"use client ";

import Link from "next/link";

export default function Header() {
  return (
    <header id="header" className="sticky top-0 z-50 bg-white py-4 ">
      <div className="container mx-auto ">
        <div className=" flex flex-row justify-center items-center">
          <img src="FASCO.png" alt="logo" className="h-8 mr-60 w-40" />

          <div className=" flex flex-row gap-7  items-center  ">
            <button>Home</button>
            <button>Deals</button>
            <button>New Arrivals</button>
            <button>Packages</button>
            <Link href="/signin">Sign in</Link>
          </div>
          <div className=" text-base  ml-10 bg-black text-white  rounded-xl px-14 py-3  ">
            Sign Up
          </div>
        </div>
      </div>
    </header>
  );
}
