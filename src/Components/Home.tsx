import React, { useEffect, useState } from "react";
import Card from "../Pages/Card";
import axios from "axios";

import FilterItems from "../Pages/FilterItems";
import Carousel from "../Pages/Carousel";
import { use_Context } from "../ContextProvider";

interface itemsData {
   _id?: string;
  id?: string;
  for?: string;
  gender?: string;
  category: string;
  description?: string;
  image: string;
  name?: string;
  title : string

  sizes: any[];
}


const Home: React.FC = () => {
  
  const [dataItems, setDataItems] = useState<itemsData[]>([]);
  const {search} = use_Context()
  

  const handleOnSubmit = async () => {
    try {
      const fetch_data = await axios.get("https://vercel-clothing-website-with-typesc-psi.vercel.app/api/data");

      const AllData = await fetch_data.data.data.ItemsData;

      setDataItems(AllData);

      console.log(AllData);
    } catch (error) {
      console.log("Can't Fetch the data", error);
    }
  };
  useEffect(() => {
    handleOnSubmit();
  }, []);
  const filterItems = dataItems.filter((item)=>item.category.toLocaleLowerCase().includes(search.toLocaleLowerCase()))
  return (
    <div>
      
      <div className="mt-20 md:mt-25">
        <Carousel />
      </div>
      <div className="md:hidden mt-2">
        <FilterItems />
      </div>
      <div className="flex flex-col justify-center items-center mt-5 md:mt-10 md:mx-10 ">
        <div className="text-5xl sm:text-6xl  w-full text-center ">
          <h1 className="leading-25 text-red-600 sm:tracking-widest  sm::ml-10 xl:ml-0  ">
            Collections
          </h1>
        </div>
        <div className="grid grid-cols-2  sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5  mt-5 ">
          {filterItems?.length > 0
            ? filterItems.map((item) => {
                return (
                  <div key={item._id}>
                    <div className="">
                      {" "}
                      <Card
                         category={item.category}
                         image={item.image}
                         title={item.category}
                         name={item.name!}
                         id = {item._id}
                        sizes={item.sizes}
                       
                      />
                    </div>
                  </div>
                );
              })
            : null}
        </div>
      </div>

     
    </div>
  );
};

export default Home;
