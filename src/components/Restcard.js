function Restcard({ restinfo }) {
  return (
    <>
      <img
        className="w-70 h-45 object-cover"
        src={
          "https://media-assets.swiggy.com/swiggy/image/upload/" +
          restinfo.info.cloudinaryImageId
        }
      ></img>
    </>
  );
}

export default Restcard;
