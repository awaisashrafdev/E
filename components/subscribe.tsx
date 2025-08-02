export default function Subscribe() {
  return (
    <div>
      <div className="flex flex-row gap-12">
        <div>
          <img src="/sub (1).png" alt=" helo" className="ml-14" />
        </div>
        <div className="  ">
          <h3 className="text-3xl flex justify-center mt-40 font-bold">
            Subscribe To Our Newsletter
          </h3>
          <div className="flex justify-center mt-8">
            {" "}
            <p className="text-sm font-extralight">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Scelerisque duis <br /> ultrices sollicitudin aliquam sem.
              Scelerisque duis ultrices sollicitudin{" "}
            </p>
          </div>
          <input
            type="email"
            className=" w-137 h-12 text-center shadow-2xl   mt-8 border-black "
            placeholder="michael@ymail.com"
          />
          <div className="flex justify-center mt-8">
            <button className="bg-black text-white  px-12 py-3 rounded-2xl shadow-2xl hover:scale-105">
              Subscribe Now
            </button>
          </div>
        </div>
        <div>
          <img src="/sub (2).png" alt="hn c" />
        </div>
      </div>{" "}
    </div>
  );
}
