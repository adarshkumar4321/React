import { RESTUARANT_LOGO } from "../utils/constants";
import UserContext from "../utils/UserContext";
import { useContext } from "react";
const RestoCard = (props) =>{
    const {restData} =  props;
    const { loggedInUser } = useContext(UserContext);
    const {cloudinaryImageId ,name, costForTwo,cuisines,avgRating, deliveryTime} = restData?.info;

    return(
        <div className="res-card hover:bg-gray-300">
            <img className="rounded-2xl w-400 h-50" alt= "logo" 
            src = {RESTUARANT_LOGO+ restData?.info.cloudinaryImageId }/>
            <h2 className="font-bold">{name}</h2>
            <h4 className="resheading">{cuisines.join(",")}</h4>
            <h4 className="resheading">{costForTwo}</h4>
            <h4 className="resheading">{avgRating}</h4>
            <h4 className="resheading">{deliveryTime}</h4>
            <h4 className="resheading">{loggedInUser}</h4>
        </div>

    )
} 

export const withPromotedLabel = (RestoCard) =>{
    return (props) => {
        return (
            <div>
                <label className="absolute bg-black text-white z-10 rounded-lg px-1">Promoted</label>
                <RestoCard {...props}/>
            </div>
        )
    }
}

export default RestoCard;