import React, {  useEffect, useState } from "react";
import { use_Context } from "../ContextProvider";



interface CarouselProps {
  image: string;
  id?: string;
}

const Carousel: React.FC = () => {
   const {search,setSearch} = use_Context()
  const Items: CarouselProps[] = [
    { image: "/carousel1.png", id: "1" },
    {
      image: "/carousel2.png",
      id: "2",
    },
    {
      image: "/carousel3.png",
      id: "3",
    },
    {
      image: "/carousel4.png",
      id: "4",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === Items.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? Items.length - 1 : prevIndex - 1,
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <div>
      <div className="w-full  md:max-w-4xl lg:min-w-250 xl:min-w-350   mx-auto overflow-hidden sm:rounded-2xl shadow-xl relative   ">
        <div
          className="flex w-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {Items.map((item) => (
            <div
              key={item.id}
              className="min-w-full h-52 sm:h-80 md:h-96  lg:h-150 relative shrink-0"
            >
              <img
                src={item.image}
                alt={`image`}
                className="w-full h-full object-cover select-none pointer-events-none brightness-70"
              />
            </div>
          ))}
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 bottom-[1%] w-full flex justify-center p-4 z-10 ">
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-slate-800 outline-none bg-white/95 rounded-xl  transition-all brightness-75
             
              max-w-70
              sm:max-w-2xl 
              md:max-w-3xl 
              lg:max-w-4xl 
              xl:max-w-6xl"
              value={search}
              onChange={(e:React.ChangeEvent<HTMLInputElement>)=>setSearch(e.target.value)}
          />
        </div>

        <button
          onClick={prevSlide}
          type="button"
          className="  absolute top-1/2 left-4 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 flex hidden md:block items-center justify-center bg-white/80 hover:bg-white backdrop-blur-sm rounded-full shadow-md text-slate-800 transition-all active:scale-95 cursor-pointer opacity-100  md:group-hover:opacity-100"
          aria-label="Previous Slide"
        >
          {" "}
          <i className="fa-solid fa-angle-left"></i>
        </button>

        <button
          onClick={nextSlide}
          type="button"
          className=" hidden md:block absolute top-1/2 right-4 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-white/80 hover:bg-white backdrop-blur-sm rounded-full shadow-md text-slate-800 transition-all active:scale-95 cursor-pointer opacity-100  md:group-hover:opacity-100"
          aria-label="Next Slide"
        >
          <i className="fa-solid fa-angle-right"></i>
        </button>
      </div>
    </div>
  );
};

export default Carousel;
