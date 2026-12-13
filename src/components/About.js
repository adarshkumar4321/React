import React from "react";
import User from "./User";
import UserClass from "./UserClass";
import UserContext from "../utils/UserContext";


class About extends React.Component{

    constructor(props){
        super(props);
        console.log("parent constructor")
    }

    componentDidMount(){
        console.log("parent compnent mounted")
    }
    render(){
        console.log("parent render")

        return(
        <div>
            <h1>About</h1>
            <div>
                LoggedIn User
                <UserContext.Consumer>
                    {({ loggedInUser }) => (
                    <h1 className="text-xl font-bold">{loggedInUser}</h1>
                    )}
                </UserContext.Consumer>
             </div>
            <h2>This is Swiggy page built using React, JS class component</h2>
            <User/>
            <UserClass  />
            
        </div>
    )
    }

}

// functional component 

// const About = () =>{
//     return(
//         <div>
//             <h1>About</h1>
//             <h2>This is Swiggy page built using React, JS</h2>
//             <User/>
//             <UserClass Name = {"Adarsh kumar from class"} location = {"Delhi"} />
//         </div>
//     )
// }

export default About;