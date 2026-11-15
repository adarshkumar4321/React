import { useEffect, useState } from "react";

const useRestaurntMenu = (resID) => {

useEffect(()=>{
    fetchMenu();
},[])

const [resinfo,setResinfo] = useState(null)

// const fetchMenu = async () => {

//     const data = await fetch("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9890065&lng=77.7013717&restaurantId=722329" + resID  );
//     const json = await data.json();

//     setResinfo(json.data)    

// }


const fetchMenu = async () => {

   
        const url = "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9890065&lng=77.7013717&restaurantId=" + resID + "&catalog_qa=undefined&submitAction=ENTER";
        // const data = await fetch(url);

        console.log("Response status:", data.status);
        console.log("Response OK:", data.ok);
        console.log("Content type:", data.headers.get("content-type"));

         const json = await data.json();
        //const responseText = await data.text();

        console.log("API response:", json);

        setResinfo(json.data);


};


return resinfo;
}

export default useRestaurntMenu;