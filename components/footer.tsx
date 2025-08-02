export default function Footer() {
  return (
    <div>
      {" "}
      <div className="flex flex-row justify-between mx-40 mt-40 mb-10">
        <div>
          <img src="/FASCO.png" alt="" />
        </div>
        <div className="text-[16px] flex flex-row gap-8">
          <button>Support Center</button>
          <button>Invoicing</button>
          <button>Contract</button>
          <button>Careers</button>
          <button>Blog</button>
          <button>FAQ,s</button>
        </div>
      </div>
      <div className="flex justify-center mb-10">
        <p className="text-sm font-extralight">
          {" "}
          Copyright © 2022 Xpro . All Rights Reseved.
        </p>
      </div>{" "}
    </div>
  );
}
