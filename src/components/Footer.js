import React from "react";
import { Link } from "react-router";

import {
  MapPin,
  ChevronDown,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  HelpCircle,
  ShieldCheck,
  Briefcase,
  Star,
} from "lucide-react";

const SwiggyFooter = () => {
  const cities = [
    "Bangalore",
    "Gurgaon",
    "Hyderabad",
    "Delhi",
    "Mumbai",
    "Pune",
    "Kolkata",
    "Chennai",
    "Ahmedabad",
    "Chandigarh",
    "Jaipur",
    "Kochi",
    "Coimbatore",
    "Lucknow",
    "Nagpur",
    "Vadodara",
    "Indore",
    "Guwahati",
    "Vizag",
    "Surat",
    "Dehradun",
    "Noida",
    "Ludhiana",
    "Trichy",
    "Vijayawada",
    "Kanpur",
    "Mysore",
    "Nashik",
    "Udaipur",
    "Pondicherry",
    "Agra",
    "Aurangabad",
    "Jalandhar",
    "Kota",
    "Madurai",
    "Allahabad",
    "Manipal",
    "Amritsar",
    "Bareilly",
    "Meerut",
    "Bhopal",
    "Ooty",
    "Bhubaneswar",
    "Raipur",
    "Bikaner",
    "Rajkot",
    "Kozhikode",
    "Central Goa",
    "Sirsa",
    "Gwalior",
    "Thrissur",
    "Kharagpur",
    "Tirupati",
    "Tirupur",
    "Vellore",
    "Thiruvananthapuram",
    "Warangal",
    "Varanasi",
  ];

  const [showAllCities, setShowAllCities] = React.useState(false);
  const displayedCities = showAllCities ? cities : cities.slice(0, 11);

  return (
    <div>
      <div className="w-[90%] mx-auto mt-16 text-gray-800">
        {/* ---------- CITIES WITH FOOD DELIVERY ---------- */}
        <h1 className="text-2xl font-bold mb-6 ml-14">
          Cities with food delivery
        </h1>
        <div className="flex flex-wrap gap-4 ml-14 mb-16">
          <Link to="https://www.swiggy.com/city/bangalore">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order food online in Bangalore
            </div>
          </Link>
          <Link to="https://www.swiggy.com/city/gurgaon">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order food online in Gurgaon
            </div>
          </Link>
          <Link to="https://www.swiggy.com/city/hyderabad">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order food online in Hyderabad
            </div>
          </Link>
          <Link to="https://www.swiggy.com/city/delhi">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order food online in Delhi
            </div>
          </Link>
          <Link to="https://www.swiggy.com/city/mumbai">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order food online in Mumbai
            </div>
          </Link>
          <Link to="https://www.swiggy.com/city/pune">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order food online in Pune
            </div>
          </Link>
          <Link to="https://www.swiggy.com/city/kolkata">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order food online in Kolkata
            </div>
          </Link>
          <Link to="https://www.swiggy.com/city/chennai">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order food online in Chennai
            </div>
          </Link>
          <Link to="https://www.swiggy.com/city/ahmedabad">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order food online in Ahmedabad
            </div>
          </Link>
          <Link to="https://www.swiggy.com/city/chandigarh">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order food online in Chandigarh
            </div>
          </Link>
          <Link to="https://www.swiggy.com/city/jaipur">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order food online in Jaipur
            </div>
          </Link>
          <div className="text-orange-600 border border-gray-300 rounded-full px-5 py-3 text-sm font-medium flex items-center gap-2 cursor-pointer hover:bg-orange-50 transition-all">
            Show More
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>

        <h1 className="text-2xl font-bold mb-6 ml-14">
          Cities with grocery delivery
        </h1>
        <div className="flex flex-wrap gap-4 ml-14 mb-16">
          <Link to="https://www.swiggy.com/instamart/city/bangalore">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order grocery delivery in Bangalore
            </div>
          </Link>
          <Link to="https://www.swiggy.com/instamart/city/gurgaon">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order grocery delivery in Gurgaon
            </div>
          </Link>
          <Link to="https://www.swiggy.com/instamart/city/hyderabad">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order grocery delivery in Hyderabad
            </div>
          </Link>
          <Link to="https://www.swiggy.com/instamart/city/delhi">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order grocery delivery in Delhi
            </div>
          </Link>
          <Link to="https://www.swiggy.com/instamart/city/mumbai">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order grocery delivery in Mumbai
            </div>
          </Link>
          <Link to="https://www.swiggy.com/instamart/city/pune">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order grocery delivery in Pune
            </div>
          </Link>
          <Link to="https://www.swiggy.com/instamart/city/kolkata">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order grocery delivery in Kolkata
            </div>
          </Link>
          <Link to="https://www.swiggy.com/instamart/city/chennai">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order grocery delivery in Chennai
            </div>
          </Link>
          <Link to="https://www.swiggy.com/instamart/city/ahmedabad">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order grocery delivery in Ahmedabad
            </div>
          </Link>
          <Link to="https://www.swiggy.com/instamart/city/chandigarh">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order grocery delivery in Chandigarh
            </div>
          </Link>
          <Link to="https://www.swiggy.com/instamart/city/jaipur">
            <div className="border border-gray-300 rounded-full px-5 py-3 text-sm font-medium hover:shadow-md cursor-pointer transition-all">
              Order grocery delivery in Jaipur
            </div>
          </Link>
          <div className="text-orange-600 border border-gray-300 rounded-full px-5 py-3 text-sm font-medium flex items-center gap-2 cursor-pointer hover:bg-orange-50 transition-all">
            Show More
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>
      </div>

      <footer className="bg-gray-200 text-black pt-16  pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-8 border-b border-gray-800">
            <div>
              <h3 className="text-black font-semibold text-lg mb-4">Company</h3>
              <ul className="space-y-3">
                <li>
                  <a href="#">About</a>
                </li>
                <li>
                  <a href="#">Careers</a>
                </li>
                <li>
                  <a href="#">Team</a>
                </li>
                <li>
                  <a href="#">Swiggy One</a>
                </li>
                <li>
                  <a href="#">Swiggy Instamart</a>
                </li>
                <li>
                  <a href="#">Swiggy Genie</a>
                </li>
              </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h3 className="text-black font-semibold text-lg mb-4">
                Contact us
              </h3>
              <ul className="space-y-3">
                <li>
                  <a href="#">Help & Support</a>
                </li>
                <li>
                  <a href="#">Partner with us</a>
                </li>
                <li>
                  <a href="#">Ride with us</a>
                </li>
              </ul>

              <h3 className="text-black font-semibold text-lg mt-8 mb-4">
                Legal
              </h3>
              <ul className="space-y-3">
                <li>
                  <a href="#">Terms & Conditions</a>
                </li>
                <li>
                  <a href="#">Cookie Policy</a>
                </li>
                <li>
                  <a href="#">Privacy Policy</a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="text-black font-semibold text-lg mb-4">
                We deliver to:
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {displayedCities.map((city, index) => (
                  <a key={index} href="#" className="transition-colors text-sm">
                    {city}
                  </a>
                ))}
                {!showAllCities && cities.length > 11 && (
                  <button
                    onClick={() => setShowAllCities(true)}
                    className="text-left   text-sm flex items-center gap-1"
                  >
                    {cities.length - 11} more cities
                    <ChevronDown className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            <div className="items-center">
              <h3 className="text-black font-semibold text-lg mb-4">
                Download App
              </h3>
              <div className="space-y-3">
                <a href="#">
                  <img
                    src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/m/play_store.png"
                    alt="Google Play"
                    className="h-12 w-36 hover:opacity-80 transition-opacity mb-4 "
                  />
                </a>
                <a href="#">
                  <img
                    src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/m/app_store.png"
                    alt="App Store"
                    className="h-12 w-36 hover:opacity-80 transition-opacity ml-1"
                  />
                </a>
              </div>
            </div>
          </div>

          <div className="py-8 border-b border-gray-800">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center mb-4 md:mb-0">
                <img
                  src="https://images.seeklogo.com/logo-png/63/1/swiggy-logo-png_seeklogo-634077.png "
                  className="w-16 rounded-[46%] h-15"
                />
                <svg className="w-32 h-12" viewBox="0 0 200 60" fill="none">
                  <text
                    x="10"
                    y="40"
                    className="text-5xl font-bold"
                    fill="#FC8019"
                  >
                    Swiggy
                  </text>
                </svg>
                <span className="text-gray-500 ml-4">© 2024 Swiggy</span>
              </div>
              <div className="flex items-center space-x-4">
                <a href="#" className="p-2 rounded-full ">
                  <Facebook className="w-5 h-5 " />
                </a>
                <a href="#" className=" p-2 rounded-full">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className=" p-2 rounded-full ">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className=" p-2 rounded-full">
                  <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className=" p-2 rounded-full ">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="pt-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <h4 className="font-semibold mb-3">For restaurants</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#">Partner With Us</a>
                  </li>
                  <li>
                    <a href="#">Apps For You</a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className=" font-semibold mb-3">For enterprises</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#">Swiggy for Corporate</a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className=" font-semibold mb-3">Learn more</h4>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="#" className="transition-colors">
                      Privacy
                    </a>
                  </li>
                  <li>
                    <a href="#" className=" transition-colors">
                      Security
                    </a>
                  </li>
                  <li>
                    <a href="#" className="transition-colors">
                      Terms
                    </a>
                  </li>
                  <li>
                    <a href="#" className=" transition-colors">
                      Sitemap
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className=" font-semibold mb-3">Social links</h4>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    <a href="#" className=" transition-colors">
                      Email
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <a href="#" className=" transition-colors">
                      Contact
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4" />
                    <a href="#" className=" transition-colors">
                      Help
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SwiggyFooter;