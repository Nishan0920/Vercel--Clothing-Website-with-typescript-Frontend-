import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { use_State } from "../ContextProvider";
import Signin from "../Pages/Signin";
import UserPortal from "../Portals/UserPortal";
import Signup from "../Pages/Signup";

interface NavItem {
  label: string;
  path: string;
}

function Navbar() {
  const [isportalopen, setIsPortalOpen] = useState<string | null>(null);
  const [toggle, setToggle] = useState<boolean>(false);
  const [dropDown, setDropDown] = useState<boolean>(false);
  const location = useLocation();
  const navigate = useNavigate()
  const openPortalSignin = (): void => setIsPortalOpen("signin");
  const openPortalSignup = (): void => setIsPortalOpen("signup");
  const closePortal = (): void => setIsPortalOpen(null);

  const token = localStorage.getItem("token");
  const state = use_State();

  const Count = state.favorite.length;
  const itemCount = state.cart.length;

  const navitems: NavItem[] = [
    { label: "Mens", path: "/mens" },
    { label: "Womens", path: "/womens" },
    { label: "Kids", path: "/kids" },
  ];

  const handleDropDown = (): void => setDropDown((prev) => !prev);
  const handleToggle = (): void => setToggle((prev) => !prev);
  useEffect(() => {
    console.log("Route changed to:", location.pathname);
    setToggle(false); // Force close the menu
  }, [location.pathname]); // Specifically watch the pathname string
  const handleLogout = () => {
    
    
    localStorage.removeItem("token");
    navigate("/")
    window.location.reload();

  };

  return (
    <div>
      <nav className="bg-gray-900 text-white p-4 fixed top-0 left-0 right-0 z-100 shadow-md">
        <div className="flex justify-between lg:mx-10 items-center relative">
          <div className="text-2xl md:text-4xl font-bold cursor-pointer ml-4">
            <Link to={"/"}>
              Style<span className="text-blue-500">Nest</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-8 w-auto px-2 py-2">
            <div className="flex gap-8 items-center text-xl">
              <Link to={"/"} className="hover:text-blue-400 transition-colors">
                Home
              </Link>
              <Link
                to={"/myorder"}
                className="hover:text-blue-400 transition-colors"
              >
                My Order
              </Link>

              <div className="relative">
                <button
                  className="cursor-pointer flex items-center gap-2 hover:text-blue-400"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDropDown();
                  }}
                >
                  Categories{" "}
                  <i
                    className={`fa-solid fa-caret-down transition-transform `}
                  ></i>
                </button>

                {dropDown && (
                  <div className="absolute top-full mt-4 left-0 bg-gray-800 rounded-2xl min-w-48 shadow-2xl z-110 border border-gray-700">
                    <ul className="flex flex-col font-medium overflow-hidden">
                      {navitems.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => setDropDown(false)}
                        >
                          <li className="px-4 py-3 hover:bg-red-700 rounded-xl transition-colors flex justify-between items-center">
                            <span>{item.label}</span>
                            <i className="fa-solid fa-caret-right text-xs"></i>
                          </li>
                        </Link>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-6 items-center">
              <Link to={"/cart"} className="text-2xl text-blue-500 relative">
                <i className="fa-solid fa-cart-shopping"></i>
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 text-xs bg-red-600 text-white px-2 py-0.5 rounded-full">
                    {itemCount}
                  </span>
                )}
              </Link>
              <Link to={"/favorite"} className="text-2xl text-red-500 relative">
                <i className="fa-solid fa-heart"></i>
                {Count > 0 && (
                  <span className="absolute -top-2 -right-2 text-xs bg-blue-500 text-white px-2 py-0.5 rounded-full">
                    {Count}
                  </span>
                )}
              </Link>
            </div>

            <div className="flex items-center gap-4">
              {token ? (
                <div className="bg-orange-600 px-5 py-2 rounded-xl hover:bg-orange-700 transition-all">
                  <button
                    className="cursor-pointer font-bold whitespace-nowrap"
                    onClick={
                      handleLogout
                    }
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="flex gap-3">
                  <button
                    className="bg-green-700 px-4 py-2 rounded-xl cursor-pointer font-bold hover:bg-green-800 transition-colors"
                    onClick={openPortalSignin}
                  >
                    SignIn
                  </button>
                  <button
                    className="bg-red-700 px-4 py-2 rounded-xl cursor-pointer font-bold hover:bg-red-800 transition-colors"
                    onClick={openPortalSignup}
                  >
                    SignUp
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="md:hidden">
            <button className="text-2xl cursor-pointer" onClick={handleToggle}>
              <i className="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>

        {toggle && (
          <div className="md:hidden mt-4 rounded-l-3xl text-white absolute top-15 right-0 bg-gray-900 h-auto min-w-40 shadow-xl border-l border-gray-800">
            <div className="text-center border-b border-red-700 py-3">
              <h1 className="tracking-widest text-2xl">MENU</h1>
            </div>
            <ul className="flex flex-col space-y-4 p-6 text-center">
              <Link to={"/"} onClick={handleToggle}>
                Home
              </Link>
              <Link
                to={"/myorder"}
                className="hover:text-blue-400 transition-colors"
              >
                My Order
              </Link>
              <div className="flex justify-center gap-8 py-2 border-y border-gray-800">
                <Link to="/cart" className="relative text-blue-500 text-2xl">
                  <i className="fa-solid fa-cart-shopping"></i>
                  {itemCount > 0 && (
                    <span className="absolute -top-2 -right-2 text-xs bg-red-600 text-white px-1.5 rounded-full">
                      {itemCount}
                    </span>
                  )}
                </Link>
                <Link to="/favorite" className="relative text-red-500 text-2xl">
                  <i className="fa-solid fa-heart"></i>
                  {Count > 0 && (
                    <span className="absolute -top-2 -right-2 text-xs bg-blue-500 text-white px-1.5 rounded-full">
                      {Count}
                    </span>
                  )}
                </Link>
              </div>

              {token ? (
                <button
                  className="bg-orange-600 py-2 rounded-xl font-bold"
                  onClick={() => {
                    localStorage.removeItem("token");
                    window.location.reload();
                  }}
                >
                  Logout
                </button>
              ) : (
                <>
                  <button
                    className="bg-green-700 py-2 rounded-xl font-bold"
                    onClick={openPortalSignin}
                  >
                    SignIn
                  </button>
                  <button
                    className="bg-red-700 py-2 rounded-xl font-bold"
                    onClick={openPortalSignup}
                  >
                    SignUp
                  </button>
                </>
              )}
            </ul>
          </div>
        )}
      </nav>

      <UserPortal isOpen={isportalopen !== null} onClose={closePortal}>
        {isportalopen === "signin" ? (
          <Signin onClose={closePortal} />
        ) : (
          <Signup onSuccess={() => setIsPortalOpen("signin")} />
        )}
      </UserPortal>
    </div>
  );
}

export default Navbar;
