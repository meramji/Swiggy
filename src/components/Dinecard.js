function Dinecard({ restdata }) {
  return (
    <div className="max-w-sm flex-none">
      <a href={restdata.cta.link}>
        <div className="relative">
          <img
            className="h-67 w-78 rounded-2xl object-cover"
            src={
              "https://media-assets.swiggy.com/swiggy/image/upload/" +
              restdata?.info?.mediaFiles[0]?.url
            }
            alt={restdata?.info?.name}
          />

          <div className="absolute bottom-0 left-0 w-full h-16 rounded-b-2xl bg-gradient-to-t from-black/70 to-transparent"></div>
          <p className="absolute left-2 bottom-2 text-xl text-white font-normal">
            {restdata?.info?.name}
          </p>
          <p className="absolute right-2 bottom-2 text-xl text-white">
            {restdata?.info?.rating?.value}
          </p>
        </div>
      </a>
    </div>
  );
}

export default Dinecard;
