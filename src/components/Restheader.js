import { Link } from "react-router";

function Restheader() {
  return (

      <div className="flex justify-between container mx-auto p-3 px-29  shadow-[0_8px_16px_rgba(0,0,0,0.55)]  ">
        <img
          src="https://images.seeklogo.com/logo-png/63/1/swiggy-logo-png_seeklogo-634077.png"
          className="rounded-[41%] h-16"
        />
        <div className="flex items-center gap-14 text-xl font-semibold">
          <Link to="https://www.swiggy.com/corporate/">
            <div className=" flex gap-2 items-center">
              Search Corporate
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="w-5 h-5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 7h16v13H4zM9 7V4h6v3"
                />
              </svg>
            </div>
          </Link>
          <Link to="https://partner.swiggy.com/login#/swiggy">
            <div className="flex items-center gap-2">
              Offers
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <path d="M20.59 13.41L11.17 4H4v7.17l9.42 9.42a2 2 0 002.83 0l4.34-4.34a2 2 0 000-2.84z" />

                <line x1="8" y1="9" x2="8" y2="9" />
                <line x1="12" y1="13" x2="12" y2="13" />
                <line x1="8" y1="13" x2="12" y2="9" />
              </svg>
            </div>
          </Link>
          <Link className=" py-3 px-4  " to="https://www.swiggy.com/support">
            <div className="flex items-center gap-2">
              Help
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 015.82 1c0 1.5-1 2-2 2s-1 1-1 1" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>
          </Link>
          <Link className="py-3 px-4 rounded-2xl" to="">
            <div className="flex items-center gap-2">
              Sign in
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="w-6 h-6 transition-transform duration-300 hover:scale-110"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 9A3.75 3.75 0 1 1 8.25 9a3.75 3.75 0 0 1 7.5 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 20.25a8.25 8.25 0 0 1 15 0M18 8v3m0 0v3m0-3h3m-3 0h-3"
                />
              </svg>
            </div>
          </Link>
          <h1>
            <div className=" flex items-center gap-2">
              Cart
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.8}
                stroke="currentColor"
                className="w-6 h-6 text-gray-900 hover:text-orange-600 transition-transform duration-300 hover:scale-110"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 3h2l.4 2M7 13h10l1.5-6H6.4M7 13l-1.6-8H3m4 8l1.5 7h8.9l1.6-7M10 20a1 1 0 11-2 0 1 1 0 012 0zm8 0a1 1 0 11-2 0 1 1 0 012 0z"
                />
              </svg>
            </div>
          </h1>
      </div>
    </div>
  );
}

export default Restheader;
