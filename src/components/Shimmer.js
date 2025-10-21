
function Shimmer() {
  return (
    <div className="flex flex-wrap justify-center gap-6 w-[80%] mx-auto mt-20">
      {Array(12)
        .fill(0)
        .map((_, i) => (
          <div
            key={i}
            className="w-[280px] h-[260px] rounded-2xl overflow-hidden shadow-md bg-gray-200 relative"
          >

            <div className="absolute inset-0 overflow-hidden">
              <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent
                              animate-shimmer-horizontal"></div>
            </div>

            <div className="h-[160px] w-full bg-gray-300"></div>


            <div className="p-3 space-y-3">
              <div className="h-4 w-3/4 rounded-lg bg-gray-300"></div>
              <div className="h-3 w-1/2 rounded-lg bg-gray-300"></div>
              <div className="h-3 w-2/3 rounded-lg bg-gray-300"></div>
            </div>
          </div>
        ))}

      <style>
        {`
          @keyframes shimmer-horizontal {
            0% { transform: translateX(-100%); }
            50% { transform: translateX(100%); }
            100% { transform: translateX(-100%); }
          }
          .animate-shimmer-horizontal {
            animation: shimmer-horizontal 1.5s linear infinite;
          }
        `}
      </style>
    </div>
  );
}

export default Shimmer;
