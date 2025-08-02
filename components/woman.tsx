import Image from "next/image";

export default function Woman() {
  return (
    <div className="mt-10 ">
      <div className="flex flex-row  ">
        <Image
          src="/cap.png"
          alt="man with cap"
          height={550}
          width={800}
          className=" bg-[#DADADA] object-contain h-[420px] flex-1"
        />
        <div className="flex flex-col justify-center bg-[#DADADA]  p-10">
          <div className="bg-[#DADADA] flex-1 md:pl-10 md:">
            <h1 className="font-extralight text-sm ">Women Collection</h1>
            <h4 className="text-[42px] font-bold">Peaky Blinders</h4>
            <p className="text-sm  mb-2 underline ">DESCRIPTION</p>
            <p className="text-sm font-extralight">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Scelerisque duis ultrices sollicitudin aliquam sem. Scelerisque
              duis ultrices sollicitudin. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Scelerisque duis.
            </p>

            <div className="flex flex-rwo gap-4 mt-4 ">
              <p>Size:</p>
              <button className="w-[53px] h-[28px] rounded-xl bg-black text-white ">
                M
              </button>
            </div>
            <p className="text-black mt-4  ">
              $<span className="text-[28px]">100</span>
              <span className="text-[20px] ">.00</span>
            </p>
            <button className="text-white bg-black md:w-[200px] md:h-[50px] rounded-2xl mt-4">
              Buy now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
