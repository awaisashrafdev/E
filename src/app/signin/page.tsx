export default function SignIn() {
  return (
    <div>
      <div className="m-5 box-border flex justify-between flex-wrap gap-[2rem]">
        <div className="min-w-[40%]">
          <img
            src="/Rectangle 19280.png"
            alt=" logo"
            className="h-160 w-[100%]"
          />
        </div>
        <div className="mt-10 w-[55%]">
          <img src="/FASCO.png" alt="logo" className="" />
          <h1 className="text-3xl font-bold mt-8">Sign In To FASCO</h1>
          <div className="flex flex-row gap-16 mt-8 ">
            <div className="flex flex-row border-2 border-blue-400 rounded-2xl">
              <button className="flex items-center space-x-2 px-4 py-2">
                <img src="/image 939.png" alt="" className="w-5 h-5" />
                <span>Sign up with Google</span>
              </button>
            </div>
            <div className="flex flex-row border-2 border-blue-400 rounded-2xl">
              <button className="flex items-center space-x-2 px-4 py-2">
                <img src="/image 940.png" alt="" className="w-5 h-5" />
                <span>Sign up with Email</span>
              </button>
            </div>
          </div>
          <div className="mt-8 flex justify-center">
            <h1 className="text-3xl font-extrabold mr-44"> -OR-</h1>
          </div>
          {/* inputs */}
          <div>
            <input
              type="email"
              className=" w-137 h-12 text-center shadow-2xl   mt-8 border-black "
              placeholder="Email"
            />
            <input
              type="password"
              className=" w-137 h-12 text-center shadow-2xl   mt-8 border-black "
              placeholder="Password"
            />
          </div>
          {/* sign in */}
          <div className="flex justify-center mt-8 mr-44">
            <button
              className="bg-black text-white  px-52
             py-3 rounded-2xl shadow-2xl hover:scale-105"
            >
              Sign In
            </button>
          </div>
          {/* registrer now button */}
          <div className="flex justify-center mt-8 mr-44">
            <button className="bg-white text-blue-400  px-44 py-3 rounded-2xl  border-blue-400 shadow-2xl hover:scale-105">
              Register Now
            </button>
          </div>
          <div className=" md:ml-88 mt-2 ">
            <h1 className="text-blue-400 hover:underline">Forget Password?</h1>
          </div>
        </div>
      </div>
      <div className="text-sm  text-right pr-[3rem]">
        FASCO Terms & Codnitions
      </div>
    </div>
  );
}
