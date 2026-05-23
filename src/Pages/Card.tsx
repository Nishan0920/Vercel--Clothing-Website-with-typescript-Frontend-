import type React from "react";
import { Link } from "react-router-dom";
import DataPortal from "../Portals/DataPortal";
import { useState } from "react";
import { use_Dispatch } from "../ContextProvider";

interface CardsProp {
  _id?: string;
  id?: string;
  for?: string;
  gender?: string;
  category: string;
  description?: string;
  image: string;
  name?: string;
  title: string;
  favorite?: string;
  sizes?: any[];
}

interface PriceProps {
  size: string;
  price: string;
}

const Card: React.FC<CardsProp> = (props) => {
  const [isportalopen, setIsPortalOpen] = useState<boolean>(false);
  const [selectedSize, setSelectedSize] = useState<PriceProps | undefined>();
  const [qty, setQty] = useState<string>("1");
  const token = localStorage.getItem("token");

  const dispatch = use_Dispatch();

  const unitPriceNum = selectedSize
    ? parseFloat(String(selectedSize.price).replace(/[^0-9.]/g, ""))
    : 0;

  const qtyNum = parseInt(qty, 10) || 0;

  const calculation = qtyNum * unitPriceNum;

  const finalPriceString = isNaN(calculation) ? "0.00" : calculation.toFixed(2);

  const openPortal = (): void => setIsPortalOpen(true);

  const closePortal = (): void => {
    setIsPortalOpen(false);
    setSelectedSize(undefined);
  };
  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (token) {
      handleAddToFavorite(e);
    } else {
      alert("Please signin for adding products to favorite");
    }
  };
  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (token) {
      handleAddToCart(e);
    } else {
      alert("Please signin for adding products to the cart");
      closePortal();
    }
  };
  const handleAddToCart = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    if (!selectedSize) {
      alert("Please select the size");
      return;
    }

    await dispatch({
      type: "ADD",
      id: props.id!,
      image: props.image,
      category: props.category,
      finalprice: String(finalPriceString),
      qty: qty,
      size: selectedSize.size,
    });

    closePortal();
  };
 

  const handleAddToFavorite = async (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();

    await dispatch({
      type: "ADD_FAVORITE",
      id: props.id!,
      image: props.image,
      category: props.category,
    });
  };
  const handleDirectOrder = async(e:React.MouseEvent)=>{
    e.preventDefault()
    if(!selectedSize){
      return alert("Select the size first")
    }
    await dispatch ({
      type : "DIRECTORDER",
      id : props.id!,
      image : props.image,
      category : props.category,
      qty : qty,
      finalprice : finalPriceString,
      size : selectedSize?.size!
    })
  }
  const handleDirectOrderClick = (e:React.MouseEvent)=>{
    e.stopPropagation()
    e.preventDefault()
    if(token){
      handleDirectOrder(e)
      closePortal()
      
    }else{
      return alert("Please signin for ordering products ")
    }
  }

  return (
    <>
      <div
        className="w-full max-w-45 sm:max-w-60 md:max-w-50 lg:max-w-50 xl:max-w-65 lg:m-1 m-0.5 cursor-pointer bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md relative lg:transition-transform lg:hover:scale-[1.02]"
        onClick={openPortal}
      >
        <div className="h-35 sm:h-50 md:h-40 lg:h-45 xl:h-50 w-full">
          <img
            src={props.image}
            alt={props.title}
            className="w-full h-full object-contain"
          />
        </div>
        <div className="p-3 sm:p-5 flex flex-col gap-2">
          <h3 className="text-xs sm:text-xl w-auto min-w-60 font-bold text-slate-800">
            {props.category}
          </h3>
          <div className="absolute top-2 right-2 text-xl px-0.5 bg-white rounded-full">
            <Link to={"/favorite"} onClick={(e) => handleFavoriteClick(e)}>
              <i className="fa-regular fa-heart text-blue-800 cursor-pointer"></i>
            </Link>
          </div>
        </div>
      </div>

      <DataPortal isOpen={isportalopen} onClose={closePortal}>
        <div className="relative flex flex-col sm:flex-row w-full bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden max-w-sm sm:max-w-xl md:max-w-2xl lg:max-w-3xl mx-auto">
          <div className="h-35 lg:h-100 sm:h-auto w-full sm:w-2/5 md:w-1/2 shrink-0">
            <img
              src={props.image}
              alt={props.title}
              className="h-full w-full object-contain"
            />
          </div>

          <div className="flex-1 p-5 sm:p-6 md:p-8 flex flex-col justify-between gap-4 md:gap-6">
            <div className="space-y-1">
              <h3 className="text-xl font-extrabold text-slate-800 tracking-tight sm:text-2xl">
                {props.category}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                {props.description}
              </p>
            </div>

            <div className="text-lg font-bold text-slate-900">
              {selectedSize ? (
                <span>Price: £{finalPriceString}</span>
              ) : (
                <span className="text-sm font-normal text-slate-400">
                  Select size to see price
                </span>
              )}
            </div>

            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Select Size
              </span>
              <div className="grid grid-cols-3 gap-3 mt-2">
                {props.sizes?.map((data) => {
                  const isSelect = selectedSize?.size === data.size;
                  return (
                    <button
                      key={data.size}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedSize(data);
                      }}
                      type="button"
                      className={`w-full flex justify-center items-center py-2.5 text-sm font-medium border rounded-xl transition-all cursor-pointer ${
                        isSelect
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-700 border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {data.size}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <label className="text-xs font-bold text-black uppercase">
                Quantity:
              </label>
              <select
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1 focus:outline-none"
              >
                {[...Array(5)].map((_, i) => {
                  const val = String(i + 1);
                  return (
                    <option key={val} value={val}>
                      {val}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className=" flex flex-col gap-2 md:flex-row md:justify-around">
              <Link to={"/myorder"}>
                <button
                  type="button"
                  className="w-full  py-3.5 px-6 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer tracking-widest" 
                 onClick={(e)=>handleDirectOrderClick(e)}>
                  Buy Now
                </button>
              </Link>
              <Link to={"/cart"}>
                <button
                  type="button"
                  className="w-full py-3.5 px-6 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold rounded-xl shadow-md transition-all active:scale-[0.98] cursor-pointer tracking-wider md:tracking-normal"
                  onClick={(e) => handleAddToCartClick(e)}
                >
                  Add To Cart
                </button>
              </Link>
            </div>
          </div>
        </div>
      </DataPortal>
    </>
  );
};

export default Card;
