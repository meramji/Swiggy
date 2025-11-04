import { configureStore } from "@reduxjs/toolkit";
import Cartreducer from "./Cartslicer";

const Store=configureStore(
    {
        reducer:{
            cartslice:Cartreducer,
        }
    }
)

export default Store;