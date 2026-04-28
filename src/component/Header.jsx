import { useState } from "react";
import { Link } from "react-router-dom";
import useOnlineStatus from "./useOnlineStatus";
const Header = () => {
  const [btnvalue, setbtnvalue] = useState("login");
  const online = useOnlineStatus();
  return (
    <div className="flex justify-between items-center h-20 bg-blue-300 shadow-lg shrink  w-full">
      <div className="h-20">
        <img className="h-full" src="../assets/ecommercelogo.png" alt="logo image"></img>
      </div>
      <div className="flex flex-wrap">
        <ul className="flex gap-7 text-black text-lg m-3">
          <li className="">Online Status:{online ? "✅" : "🔴"}</li>
          <li className=""><Link to="/">Home</Link></li>
          <li className=""><Link to="/about">About</Link></li>
          <li className=""><Link to="/contactus">Contact us</Link></li>
          <li className=""><Link to="/store">Store</Link></li>
          <li className=""><Link to="/patners">Patners</Link></li>
          <li><button className="mx-2 rounded-sm border px-2" onClick={() => {
            btnvalue === "login" ? setbtnvalue("logout") : setbtnvalue("login");
          }
          }>{btnvalue}</button>
          </li>
        </ul>
      </div>
    </div>
  )
}
export default Header;