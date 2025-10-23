import { useParams } from "react-router";
import { useState, useEffect } from "react";
import MenuCard from "./MenuCard";

function Restaurantmenu() {
  let { id } = useParams();
  console.log(id);

  const [restdata, setrestdata] = useState([]);

  useEffect(() => {
    async function fetchdata() {
      const proxyserver = "https://cors-anywhere.herokuapp.com/";
      const Swiggyapi = `https://www.swiggy.com/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=26.8324151&lng=80.92915119999999&restaurantId=${id}`;
      const response = await fetch(proxyserver + Swiggyapi);
      const data = await response.json();
      const tempData =
        data?.data?.cards[5]?.groupedCard?.cardGroupMap?.REGULAR.cards;
      const filterdata = tempData.filter(
        (items) => "title" in items?.card?.card
      );
      setrestdata(filterdata);
    }
    fetchdata();
  }, []);
  console.log(restdata);
  return (
    <div className="w-[80%] mx-auto mt-20 ">
      {restdata.map((menuitems) => (
        <MenuCard
          key={menuitems?.card?.card?.title}
          menuitems={menuitems?.card?.card}
        ></MenuCard>
      ))}
    </div>
  );
}

export default Restaurantmenu;
