import Restheader from "./Restheader";
import { Outlet } from "react-router";
function Secondaryhome() {
  return (
    <>
      <Restheader></Restheader>
      <Outlet></Outlet>
    </>
  );
}

export default Secondaryhome;
