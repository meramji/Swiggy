import { useParams } from "react-router";

function Restaurantmenu() {
  let id = useParams();
  console.log(id);

  return (
    <>
      <h1>Hello coders</h1>
    </>
  );
}

export default Restaurantmenu;
