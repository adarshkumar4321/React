import {HEADER_LOGO} from "../utils/constants";
import { useState } from "react";
import {Link} from "react-router-dom";
import useOnlineStaus from "../utils/useOnlineStatus";

const Header = () => 
{
    const onlinestatus = useOnlineStaus()
    const [btnName, setbtnName] = useState("Login")
    return(
        <div className="Header">
            <div className="logo-container">
                <img  className="logo" src= {HEADER_LOGO}/>
            </div>
            
            <div className="Nav-items">
                <ul>
                    <li>Page status : {onlinestatus ? "🟢" : "🔴" } </li>
                    <li><Link to = "/Grocerry" >Grocerry</Link></li>
                    <li>  <Link to = "/"> Home </Link>  </li>
                    <li> <Link to= "/About"> About us </Link> </li>
                    <li>Contact Us</li>
                    <li>Cart</li>
                    <button onClick={() => {btnName === "Login" ? 
                        setbtnName("Logout") :setbtnName("Login");
                    }}>{btnName}</button>
                </ul>
            </div>

        </div>
    )
} 

export default Header;