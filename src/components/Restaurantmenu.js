import { useParams } from "react-router";
import { useState, useEffect } from "react";
import MenuCard from "./MenuCard";
import { Link } from "react-router";
import Shimmerinfo from "./Shimmerinfo.js"

function Restaurantmenu() {
  let { id } = useParams();
  console.log(id);
  const [selected, Setselected] = useState(null);

  const [restdata, setrestdata] = useState([]);

  useEffect(() => {
    async function fetchdata() {
      const proxyserver = "https://cors-anywhere.herokuapp.com/";
      const Swiggyapi = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=26.8324151&lng=80.92915119999999&restaurantId=${id}`;
      const response = await fetch(proxyserver + Swiggyapi);
      const data = await response.json();
      const tempData =
        data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR?.cards ?? [];
      const filterdata = tempData.filter(
        (items) => "title" in items?.card?.card
      );
      setrestdata(filterdata);
    }
    fetchdata();
  }, []);
  console.log(restdata);

  
  if (restdata.length == 0) {
    return <Shimmerinfo></Shimmerinfo>;
  }

  return (
    <div>
      <div className="w-[80%] mx-auto mt-8">
        <p className="text-xl ml-145">MENU</p>
        <Link to={`/city/lucknow/${id}/search`}>
          <div className="w-full text-center py-2 bg-gray-200 text-xl rounded-2xl">
            Search for dishes
          </div>
        </Link>
      </div>
      <div className="w-[80%] mt-8 mb-4 ml-38">
        <button
          className={`text-base xl py-2 px-7 mr-3  border-2 rounded-4xl ${
            selected === "veg" ? "bg-green-500 text-white" : "bg-gray-400"
          }`}
          onClick={() => Setselected(selected === "veg" ? null : "veg")}
        >
          Veg
        </button>
        <button
          className={`text-base py-2 px-3 mr-2 border-2 rounded-4xl  ${
            selected === "Nonveg" ? "bg-red-700 text-white" : "bg-gray-400"
          }`}
          onClick={() => Setselected(selected === "Nonveg" ? null : "Nonveg")}
        >
          Non-veg
        </button>
      </div>
      <div className="w-[80%] mx-auto mt-3 ">
        {restdata.map((menuitems) => (
          <MenuCard
            key={menuitems?.card?.card?.title}
            menuitems={menuitems?.card?.card}
            foodselected={selected}
          ></MenuCard>
        ))}
      </div>
    </div>
  );
}

export default Restaurantmenu;
