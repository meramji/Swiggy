import { Link } from "react-router";

function Restheader() {
  return (
    <div>
      <div className="flex justify-between container mx-auto p-3 px-29 font-serif shadow-[0_8px_16px_rgba(0,0,0,0.55)]  ">
        <img
          src="https://images.seeklogo.com/logo-png/63/1/swiggy-logo-png_seeklogo-634077.png"
          className="rounded-[41%] h-16"
        />
        <div className="text-xl  font-semibold flex gap-16 items-center">
          <Link to="https://www.swiggy.com/corporate/">Search Corporate</Link>
          <Link to="https://partner.swiggy.com/login#/swiggy">Offers</Link>
          <Link className=" py-3 px-4  " to="https://www.swiggy.com/support">
            Help
          </Link>
          <Link className="py-3 px-4 rounded-2xl" to="">
            Sign in
          </Link>
          <h1>Cart</h1>
        </div>
      </div>
    </div>
  );
}

export default Restheader;
