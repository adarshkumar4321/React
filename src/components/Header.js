import {HEADER_LOGO} from "../utils/constants";
import { useState } from "react";
import {Link} from "react-router-dom";
import useOnlineStaus from "../utils/useOnlineStatus";
import Button from '@mui/material/Button';
import UserContext from "../utils/UserContext";

const Header = () => 
{
    const onlinestatus = useOnlineStaus()
    const [btnName, setbtnName] = useState("Login")
    return(
        <div className="flex justify-between bg-emerald-100">
            <div className="logo-container">
                <img  className="logo" src= {HEADER_LOGO}/>
            </div>
            
            <div className="Nav-items">
                <ul className="flex">
                    <li>Page status : {onlinestatus ? "🟢" : "🔴" } </li>
                    <li><Link to = "/Grocerry" >Grocerry</Link></li>
                    <li>  <Link to = "/"> Home </Link>  </li>
                    <li> <Link to= "/About"> About us </Link> </li>
                    <li><Link to="/Contact">Contact Us</Link></li>
                    <li>Cart</li>
                    <Button variant="outlined" className="border w-20 h-15 " onClick={() => {btnName === "Login" ? 
                        setbtnName("Logout") :setbtnName("Login");
                    }}>{btnName}</Button>
                </ul>
            </div>

        </div>
    )
} 

export default Header;