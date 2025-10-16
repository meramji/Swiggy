import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import FoodOptions from "./components/Foodoptions";
import GroceryOptions from "../src/components/Groceryoptions.js";
import DineOptions from "./components/Dineoptions.js";

function App() {
  return (
    <>
      <Header></Header>
      <FoodOptions></FoodOptions>
      <GroceryOptions></GroceryOptions>
      <DineOptions></DineOptions>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App></App>);
