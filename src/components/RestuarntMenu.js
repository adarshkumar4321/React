import { useEffect, useState } from "react"; 
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useRestaurntMenu from "../utils/useRestraurntMenu"

const RestuarntMenu = () => {

const {resid} = useParams();
const resInfo = useRestaurntMenu(resid)

const {name,costForTwoMessage,cuisines} = resInfo?.cards[2]?.card?.card?.info || {};

    return  resInfo === null ? <Shimmer/>: (

        <div className="menu">
            <h1> {name} </h1>
            <h5>{cuisines?.join(",")}</h5>
            <h3>{costForTwoMessage}</h3>
            <ul>
                <li>Biriyani</li>
                <li>Burger</li>
                <li>Pizza</li>
                <li>Juices</li>
            </ul>
        </div>
    )
}


export default RestuarntMenu;