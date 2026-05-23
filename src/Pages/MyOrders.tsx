import { use_Dispatch, use_State } from "../ContextProvider";

const MyOrders = () => {
  const state = use_State();
  const dispatch = use_Dispatch();
  const orderData = state.orders;
  const totalAmount = orderData.reduce((price: number, item) => {
    const itemPrice = Number(item.finalprice) || 0;
    const itemQuantity = item.qty ? Number(item.qty) : 1;
    return price + itemPrice * itemQuantity;
  }, 0);
  if (orderData.length === 0) {
    return (
      <div className="flex flex-col gap-4 text-white justify-center items-center h-screen">
        <h1 className="text-4xl sm:text-7xl">Nothing Order</h1>
        <p className="text-2xl sm:text-3xl">order items first</p>
      </div>
    );
  }
  return (
    <>
      <div className="min-h-screen mt-30 mx-10 lg:mx-30">
        <div className="text-3xl md:text-5xl lg:text-6xl text-white text-center">
          <h1 className="px-4 py-4 tracking-wider   lg:tracking-widest">
            Order Collections
          </h1>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-5">
          {orderData.map((data: any) => (
            <div
              key={data.id}
              className="flex flex-col bg-blue-700 rounded-xl shadow-lg border border-amber-400 overflow-hidden text-white transition-transform hover:scale-[1.02]"
            >
              <div className="h-40 w-full bg-white relative">
                <img
                  src={data.image}
                  alt={data.category}
                  className="w-full h-full object-contain p-4"
                />
                <div className="  max-w-5 text-center absolute top-2 right-4  text-red-700  ">
                  <button
                    className="text-xl cursor-pointer "
                    onClick={() => dispatch({ type: "REMOVEORDER", id: data.id })}
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>
                </div>
              </div>

              <div className="p-4 flex flex-col gap-2">
                <div className="flex justify-between items-start">
                  <h1 className="text-xs sm:text-sm font-bold uppercase tracking-wide truncate">
                    {data.category}
                  </h1>
                  <span className="bg-amber-400 text-blue-900 px-1.5 py-0.5 rounded sm:text-xs text-[10px] font-bold">
                    {data.size}
                  </span>
                </div>

                <div className="flex justify-between items-center mt-1">
                  <div className="flex flex-col">
                    <span className="text-slate-300 text-[10px] uppercase">
                      Total
                    </span>
                    <p className="sm:text-lg font-black text-amber-400">
                      £{data.finalprice}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-300 text-[10px] uppercase">
                      Qty
                    </span>
                    <p className="text-sm font-bold">{data.qty}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-20 w-full flex flex-col gap-5  items-center ">
          <span className="text-2xl  font-bold text-green-500">
            TotalAmount : £{totalAmount.toFixed(2)}
          </span>
        </div>
      </div>
    </>
  );
};

export default MyOrders;
