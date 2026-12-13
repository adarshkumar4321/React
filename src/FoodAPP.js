import React, { useState } from "react";
import ReactDom from "react-dom/client";
import { lazy , Suspense} from "react";
import { useState, useEffect } from "react";
import Header from "./components/Header";
import Body from "./components/Body";
import About from "./components/About"
import Error from "./components/Error";
import Contact from "./components/Contact"
import RestuarntMenu from "./components/RestuarntMenu";
import Shimmer from "./components/Shimmer";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import UserContext from "./utils/UserContext";


//import Grocery from "./components/Grocery";

// Chunking
// Code Splitting
// Dynamic Bundling
// lazy Loading
// on demand loadi

const Grocerry = lazy(() => import("./components/Grocerry"))


const App = () =>
{ 

    const [userName, setUserName] = useState();

    //authentication
    useEffect(() => {
        // Make an API call and send username and password
        const data = {
        name: "Adarsh ",
        };
        setUserName(data.name);
    }, []);

    return(
      <UserContext.Provider value={{ loggedInUser: userName, setUserName }}>
        <div className="app">
          <Header />
          <Outlet />
        </div>
      </UserContext.Provider>
    )
}

const Approute = createBrowserRouter([
    { 
        path: "/",
        element: <App />,
        children:[
            {
                path : "/Grocerry",
                element: <Suspense fallback = {<Shimmer/>}><Grocerry/></Suspense>
            },
            {
                path : "/",
                element: <Body/>
            },
            {
                path : "/About",
                element: <About/>
            },
            {
                path : "/Contact",
                element : <Contact/>
            },
            {
                path: "/restuarnt/:resId",
                element: <RestuarntMenu/>
            }

        ],
        errorElement: <Error/>
    }

])

const Root = ReactDom.createRoot(document.getElementById("root"))

Root.render(<RouterProvider router={Approute} />)