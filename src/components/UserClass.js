import React from "react";


class UserClass extends React.Component{

    constructor(props)
    {
        
        super(props);
        
        this.state = {
            Count : 1,
            Count2 : 2,
            userinfo: {
                login: "   ",
                id: "   ",
                avatar_url: "    "
            },
        };

        console.log(this.props.location + "child constructor" )
    }

    async componentDidMount(){
        const data = await fetch("https://api.github.com/users/adarshkumar4321") 
        const json = await data.json()

        this.setState({userinfo: json})

        console.log("child class ccomponent did mount called")
    }
    

    render(){
        console.log("child render")
    const {login, id, avatar_url} = this.state.userinfo;
    // const {Count, Count2} = this.state;
    

    return(
        <div className="usercard"> 
            <h3> {login} </h3>
            {/* <h4>count: {Count} and {Count2} </h4>
            <button onClick={
                () =>{
                    this.setState({Count : this.state.Count+1})
                }
            }>
                Click on increase
            </button> */}
            <img src = {avatar_url} />
            <h4>Location: {id} </h4>
            <h4>contact: ########## </h4>
        </div>
    );
    };

}


export default UserClass; 