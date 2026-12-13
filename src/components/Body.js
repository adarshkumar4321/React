
import RestoCard  from "./RestoCard";
import restList from "../utils/mockData";
import Shimmer from "./Shimmer";
import { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import Button from '@mui/material/Button';
import useOnlineStaus from "../utils/useOnlineStatus";
import { withPromotedLabel } from "./RestoCard";
import UserContext from "../utils/UserContext";


const Body = () =>{

  let [resList, setfilterList] = useState([]);
  let [searchFilterList, setsearchfilterList] = useState([]);
  let [searchText, setsearchText] = useState("");

  const RestuarntcardPromoted = withPromotedLabel(RestoCard)

  useEffect( () =>{
    fetchData();
  }, [] )

  const fetchData = async () => {
   const data = await fetch(
    "https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9890065&lng=77.7013717&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
  );

    const json = await data.json();
    // console.log(json)
    setfilterList(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
    setsearchfilterList(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants)
    
  };
    
  const onlinestatus = useOnlineStaus();
  const { loggedInUser, setUserName } = useContext(UserContext);

  if (onlinestatus === false)
    return <h1>The page is Offline, check your connection</h1>
   
  return resList.length===0 ? <Shimmer/> : (
    <div className="Body">

    {/* <div className="search">search</div> */}
    <div className="filter flex items-center">
        <div className="search">
            <input className="search-box border border-solid m-5" type="text" value={searchText} onChange={(e) => {setsearchText(e.target.value); }  } />
        </div>
        <div>
            <Button className="search-btn" onClick={() => {
              searchFilterList = resList.filter((res) => {
                return res.info.name
                .toLowerCase().includes(searchText.toLowerCase());
              } );

              setsearchfilterList(searchFilterList)
              console.log(searchFilterList)
            }
            }>
              search</Button>
        </div>

        <div>
            <Button className="filter-btn m-5" 
              onClick={ () => {
              filterList = resList.filter( 
                (res) => res.info.avgRating >= 4.0
              ); 
              setfilterList(filterList)
              } } 
             > Top Rated
            </Button>
        </div>
        <div className="search m-4 p-4 flex items-center">
          <label className="p-2">UserName : </label>
          <input
            className="border border-black p-0.5"
            value={loggedInUser}
            onChange={(e) => setUserName(e.target.value)}
          />
        </div>

    </div>
    
    <div className="restro-cont">
      {searchFilterList.map( (restaurants) => 
      <Link  key= {restaurants.info.id}  to={"/restuarnt/" + restaurants.info.id}>
       {restaurants.info.isOpen ? <RestuarntcardPromoted restData={restaurants} /> : <RestoCard  restData={restaurants} />  }  
      </Link>)}
    </div>

    </div>
  )
}

export default Body;