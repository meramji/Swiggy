import { configureStore } from "@reduxjs/toolkit";
import Cartreducer from "./Cartslicer";

const Store=configureStore(
    {
        reducer:{
            carslice:Cartreducer,
        }
    }
)

export default Store;