import Header from "./Header";
import FoodOptions from "./Foodoptions";
import GroceryOptions from "./Groceryoptions";
import DineOptions from "./Dineoptions";
import Footer from "./Footer.js";

function Home() {
  return (
    <>
      <Header></Header>
      <FoodOptions></FoodOptions>
      <GroceryOptions></GroceryOptions>
      <DineOptions></DineOptions>
      <Footer></Footer>
    </>
  );
}

export default Home;
