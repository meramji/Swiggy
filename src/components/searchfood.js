import { useState, useEffect } from "react";
import { useParams } from "react-router";
import Searchcard from "./Searchcard";
import Searchcard from "./Searchcard";

function Searchfood() {
  const { id } = useParams();
  const [food, setfood] = useState("");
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

  return (
    <div className="w-[80%] mx-auto mt-20">
      <input
        placeholder="Search Here"
        className="w-full pl-10 py-4 text-xl bg-gray-200 rounded-2xl"
        onChange={(e) => setfood(e.target.value)}
      ></input>
      <div className="text-2xl">
        {restdata.map((fooditems)=>
          <Searchcard
            key={fooditems?.card?.card?.title}
            restdata={fooditems?.card?.card}x
            food={food}
          ></Searchcard>)
        }
      </div>
    </div>
  );
}
export default Searchfood;
