import React from "react";
import ReactDOM from "react-dom/client";
import Restaurant from "./components/Restaurant.js";
import { BrowserRouter, Routes, Route } from "react-router";
import Home from "./components/Home.js";
import Restaurantmenu from "./components/Restaurantmenu.js";
import Searchfood from "./components/searchfood.js";
import Secondaryhome from "./components/Secondaryhome.js";
import { Store } from "./Stored/Store.js";
import { Provider } from "react-redux";

function App() {
  return (
    <>
      <Provider>
        <BrowserRouter store={Store}>
          <Routes>
            <Route path="/" element={<Home></Home>}></Route>
            <Route element={<Secondaryhome></Secondaryhome>}>
              <Route
                path="/restaurant"
                element={<Restaurant></Restaurant>}
              ></Route>
              <Route
                path="/city/lucknow/:id"
                element={<Restaurantmenu></Restaurantmenu>}
              ></Route>
              <Route
                path="/city/lucknow/:id/search"
                element={<Searchfood></Searchfood>}
              ></Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App></App>);
