import { BrowserRouter, Route, Routes } from "react-router-dom";

import Home from "./Components/Home";
import Cart from "./Pages/Cart";
import Men from "./Pages/Men";
import Women from "./Pages/Women";
import Kids from "./Pages/Kids";
import { CardProvider } from "./ContextProvider";
import Favorite from "./Pages/Favorite";
import MyOrders from "./Pages/MyOrders";
import Signup from "./Pages/Signup";
import Signin from "./Pages/Signin";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

function App() {


  return (
    <CardProvider>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/mens" element={<Men />} />
          <Route path="/womens" element={<Women />} />
          <Route path="/kids" element={<Kids />} />
          <Route path="/favorite" element={<Favorite />} />
          <Route path="/myorder" element={<MyOrders />} />
          
     
          <Route path="/signup" element={<Signup  onSuccess={()=>window.location.href="/signin"} />} />
          <Route path="/signin" element={<Signin onClose={()=>{}} />} />
        </Routes>
        <Footer/>

     
       
        
      </BrowserRouter>
    </CardProvider>
  );
}

export default App;