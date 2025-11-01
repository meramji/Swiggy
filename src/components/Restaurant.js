import { useEffect, useState } from "react";
import Restcard from "./Restcard";
import Shimmer from "./Shimmer";

function Restaurant() {
  const [restdata, setrestdata] = useState([]);
  useEffect(() => {
    async function fetchdata() {
      const proxyserver = "https://cors-anywhere.herokuapp.com/";
      const Swiggyapi =
        "https://www.swiggy.com/dapi/restaurants/list/v5?offset=0&is-seo-homepage-enabled=true&lat=26.8373&lng=80.9165&carousel=true&third_party_vendor=1";
      const response = await fetch(proxyserver + Swiggyapi);
      const data = await response.json();
      console.log(data);
      setrestdata(
        data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
          ?.restaurants
      );
    }
    fetchdata();
  }, []);

  console.log(restdata);

  if (restdata.length == 0) {
    return <Shimmer></Shimmer>;
  }

  
  return (
    <div className="flex flex-wrap w-[80%] mx-auto mt-14 gap-5">
      {restdata.map((restinfo) => (
        <Restcard key={restinfo?.info?.id} restinfo={restinfo}></Restcard>
      ))}
    </div>
  );
}

export default Restaurant;
