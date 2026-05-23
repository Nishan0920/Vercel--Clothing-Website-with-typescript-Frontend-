import { use_Dispatch, use_State } from "../ContextProvider";

const Favorite = () => {
  const state = use_State();
  const AddFavorite = state.favorite;
  const dispatch = use_Dispatch();

  if (AddFavorite.length === 0) {
    return (
      <div className="flex flex-col gap-4 text-white justify-center items-center h-screen">
        <h1 className="text-4xl sm:text-7xl">Favorite Is Empty</h1>
        <p className="text-2xl sm:text-3xl">add items to the Favorite</p>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen  mx-10 lg:mx-30 mt-30">
        <div className="text-xl md:text-5xl lg:text-6xl text-white text-center ">
          <h1 className="px-4 py-4  lg:tracking-widest">Favorite Collection</h1>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-5">
          {AddFavorite.map((data: any) => (
            <div
              key={data.id}
              className="flex flex-col bg-blue-700 rounded-xl shadow-lg border border-amber-400 overflow-hidden text-white transition-transform hover:scale-[1.02]"
            >
              <div className="h-40 w-full bg-white">
                <img
                  src={data.image}
                  alt={data.category}
                  className="w-full h-full object-contain p-4"
                />
                <div className="  max-w-5 text-center absolute top-2 right-4  text-red-700  ">
                  <button
                    className="text-xl cursor-pointer "
                    onClick={() =>
                      dispatch({ type: "REMOVE_FAVORITE", id: data.id })
                    }
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </div>
              </div>

              <div className="p-4 flex flex-col gap-2">
                <div className="flex justify-between items-start">
                  <h1 className="text-xs sm:text-sm font-bold uppercase tracking-wide mx-auto">
                    {data.category}
                  </h1>
                </div>
                 </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Favorite;
