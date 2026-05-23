import { useState, useEffect } from "react";
import axios from "axios";
import Card from "./Card";
import FilterItems from "./FilterItems";
import { use_Context } from "../ContextProvider";

interface kidDataProps {
  _id?: string;
  id?: string;
  name: string;
  category: string;
  description?: string;
  for?: string;
  gender?: string;
  image: string;
  title: string;
  sizes: any[];
}
const Kids = () => {
  const [kidData, setkidData] = useState<kidDataProps[]>([]);
  const { search, setSearch } = use_Context();
  const handleKidData = async () => {
    try {
      const Kids = await axios.get("https://vercel-clothing-website-with-typesc-psi.vercel.app/api/data");
      const KidsData = await Kids.data.data.ItemsData;

      setkidData(KidsData);
    } catch (error) {
      console.log("Error in fetching", error);
    }
  };
  useEffect(() => {
    handleKidData();
  }, []);
  const filterKidsItems = kidData.filter((item) =>
    item.category.toLocaleLowerCase().includes(search.toLocaleLowerCase()),
  );
  return (
    <>
      <div
        className="relative group mt-25 mx-auto overflow-hidden
                w-[95%]         
                md:w-[90%]       
                lg:w-full        
                max-w-350   

                h-50       
                sm:h-75    
                md:h-100    
                lg:h-137.5    
                xl:h-150     
                
                flex justify-center items-center brightness-90"
      >
        <img
          src="/carousel4.png"
          alt="Carousel"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute left-2/4 -translate-x-1/2 bottom-[1%] w-full flex justify-center p-4 z-10  ">
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-white outline-none bg-blue-400 rounded-xl  transition-all 
                   
                    max-w-70
                    sm:max-w-2xl 
                    md:max-w-3xl 
                    lg:max-w-4xl 
                    xl:max-w-6xl"
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSearch(e.target.value)
            }
          />
        </div>
      </div>
      <div className="mt-10 md:hidden">
        <FilterItems />
      </div>
      <div className="flex flex-col justify-center items-center mt-10 md:mt-10">
        <div className="text-red-700  w-full text-center ">
          <h1 className="text-3xl tracking-wider sm:text-6xl sm:tracking-wider md:tracking-widest leading-25 ">
            Boy Collections
          </h1>
        </div>

        <div className="grid grid-cols-2  sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 mt-10 ">
          {filterKidsItems?.length > 0
            ? filterKidsItems.map((data) => {
                if (data.gender === "Boys") {
                  return (
                    <div key={data._id}>
                      <div>
                        <Card
                          title={data.category}
                          image={data.image}
                          description={data.description}
                          category={data.category}
                          sizes={data.sizes}
                        />
                      </div>
                    </div>
                  );
                }
              })
            : null}
        </div>
      </div>
      <div className="flex flex-col justify-center items-center mt-20">
        <div className="text-red-700  w-full text-center ">
          <h1 className="text-3xl tracking-wide sm:text-6xl sm:tracking-wider md:tracking-widest leading-25 ">
            Girl Collections
          </h1>
        </div>

        <div className="grid grid-cols-2  sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 mt-10 ">
          {filterKidsItems?.length > 0
            ? filterKidsItems.map((data) => {
                if (data.gender === "Girls") {
                  return (
                    <div key={data._id}>
                      <div>
                        <Card
                          title={data.category}
                          description={data.description}
                          image={data.image}
                          category={data.category}
                          sizes={data.sizes}
                        />
                      </div>
                    </div>
                  );
                }
              })
            : null}
        </div>
      </div>
    </>
  );
};

export default Kids;
