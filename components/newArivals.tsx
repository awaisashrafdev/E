export default function NewArival() {
  return (
    <div className="mx-60 mt-20">
      <div>
        <h1 className="text-4xl flex justify-center ">New Arrivals</h1>
        <p className="flex justify-center mx-40">
          <span className="font-extralight mt-10 text-center text-sm ">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque
            duis ultrices sollicitudin aliquam sem. Scelerisque duis ultrices
            sollicitudin
          </span>
        </p>
      </div>
      <div className="flex justify-between mt-20 mb-10">
        <button className="   bg-[#C7C7C7] text-white  rounded-xl px-8 py-3 border-s-black ">
          Men’s Fashion
        </button>
        <button className="   bg-black text-white  rounded-xl px-8 py-3 hover:bg-black border-s-black">
          Women’s Fashion
        </button>
        <button className="   bg-[#C7C7C7] text-white  rounded-xl px-8 py-3 border-s-black">
          Women Accessories
        </button>
        <button className="   bg-[#C7C7C7] text-white  rounded-xl px-8 py-3 border-s-black">
          Men Accessories
        </button>
        <button className="   bg-[#C7C7C7] text-white  rounded-xl px-8 py-3 border-s-black ">
          Discount Deals
        </button>
      </div>
    </div>
  );
}
