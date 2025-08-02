"use client";
import { useState, useEffect } from "react";
import Header from "../../components/header";
import Hero from "../../components/hero";

import SaleEnd from "../../components/saleEnd";
import ImageCarousel from "../../components/ImageCarousel";
import NewArival from "../../components/newArivals";
import Product from "../../components/product";
import Woman from "../../components/woman";
import Features from "../../components/features";
import Instagram from "../../components/instagram";
import Review from "../../public/review";
import Reviews from "../../components/reviews";
import Subscribe from "../../components/subscribe";
import Footer from "../../components/footer";

export default function FACCO() {
  return (
    <>
      {/* <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-18  hover:[#E0E0E0]"
      >
        <img src="/scroll.png" alt="" className="h-10" />
      </button>

      <button className="fixed bottom-0 right-28">
        <img src="/icon.png" alt="" className=" h-20 " />
      </button> */}

      <Header />
      <Hero />

      <div className="flex flex-row  gap-4 items-center">
        <div className=" flex-2 ml-60">
          <SaleEnd />
        </div>
        <div className="flex-4 mr-60 ">
          <ImageCarousel />
        </div>
      </div>

      <NewArival />
      <Product />
      <div className="flex justify-center">
        <button className=" text-base  bg-black text-white  rounded-xl px-14 py-3   mt-10  ">
          View More
        </button>
      </div>
      <Woman />
      <Features />
      <Instagram />

      <Reviews />
      <Subscribe />
      <Footer />
    </>
  );
}
