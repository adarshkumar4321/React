import { useEffect, useState } from "react";

const useRestaurntMenu = (resID) => {

useEffect(()=>{
    fetchMenu();
},[])

const [resinfo,setResinfo] = useState(null)

const fetchMenu = async () => {
const swiggyURL =
  `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9890065&lng=12.7013717&restaurantId=${resID}&catalog_qa=undefined&submitAction=ENTER`;

const url = `https://api.allorigins.win/raw?url=${encodeURIComponent(swiggyURL)}`;
    const data = await fetch(url);

    // const json = JSON.parse(responseText);
    const json = await data.json();

    console.log("API response:", json);

    setResinfo(json.data);
};


return resinfo;
}

export default useRestaurntMenu;


// import { useEffect, useState } from "react";

// const useRestaurntMenu = (resID) => {
//   const [resinfo, setResinfo] = useState(null);

//   useEffect(() => {
//     if (!resID) return;

//     fetchMenu();
//   }, [resID]);

//   const fetchMenu = async () => {
//     try {
//       const url = "https://api.allorigins.win/raw?url=${"+encodeURIComponent(
//         "https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=12.9890065&lng=12.7013717&restaurantId=") +
//         resID +
//         "&catalog_qa=undefined&submitAction=ENTER";

//       const response = await fetch(url);

//       console.log("Status:", response.status);
//       console.log("Response OK:", response.ok);

//       // Read response as text first
//       const text = await response.text();

//       console.log("Response body:", text);

//       // Convert text into JSON
//       const json = JSON.parse(text);

//       console.log("Menu API response:", json);

//       setResinfo(json.data);
//     } catch (error) {
//       console.log("Error name:", error.name);
//       console.log("Error message:", error.message);
//       console.log("Full error:", error);
//     }
//   };

//   return resinfo;
// };

// export default useRestaurntMenu;