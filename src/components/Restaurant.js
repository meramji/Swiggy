import { useEffect, useState } from "react";
function Restaurant() {
  const [restdata, setrestdata] = useState([]);
  useEffect(() => {
    async function fetchdata() {
      const proxyserver = "https://cors-anywhere.herokuapp.com/";
      const Swiggyapi =
        "https://www.swiggy.com/mapi/restaurants/list/v5?offset=0&is-seo-homepage-enabled=true&lat=26.8373&lng=80.9165&carousel=true&third_party_vendor=1";
      const response = await fetch(proxyserver + Swiggyapi);
      const data = await response.json();
      setrestdata(data.data.cards[1].card.card.gridElements.infoWithStyle.restaurants);
    }
    fetchdata();
  }, []);

  console.log(restdata);
  //   return <></>;
}

export default Restaurant;
