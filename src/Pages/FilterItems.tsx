import { Link } from "react-router-dom";
interface FilterData {
  imageUrl: string;
  text: string;
  path: string;
}

const FilterItems = () => {
  const Items: FilterData[] = [
    { imageUrl: "/men1.png", text: "Men", path: "/mens" },
    { imageUrl: "/women1.png", text: "Women", path: "/womens" },
    { imageUrl: "/boys1.png", text: "Boy", path: "/kids" },
    { imageUrl: "/girls1.png", text: "Girl", path: "/kids" },
  ];

  return (
    <div className=" flex flex-col gap-5 items-center  text-white w-full overflow-hidden">
     
      <div className="text-center  w-full">
        <h1 className="py-4 text-4xl tracking-wide text-red-700 font-extrabold  ">
          Categories
        </h1>
      </div>

      
      <div className="flex sm:justify-center  overflow-x-auto gap-20 w-full px-6 scrollbar-none ">
        {Items.map((item) => (
          <Link to={item.path} key={item.text} className="shrink-0">
            <div className="cursor-pointer">
              <div>
                <img
                  src={item.imageUrl}
                  alt="image"
                  className="h-15 w-15 rounded-full object-cover"
                />
              </div>

              <div>
                <h1 className="sm:text-xl text-center mt-1 ">
                  {item.text}
                </h1>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default FilterItems;
