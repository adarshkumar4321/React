import { useState } from "react";

const Contact = () =>{
const [showItems, setShowitems] = useState(false) 

const handleClick =() =>{
        setShowitems(!showItems)

    };

    return (
        <div>
            <div className="w-6/12 mx-auto my-4 p-4 ">
               <div className="flex justify-between cursor-pointer" onClick={handleClick}>
                  <span className="font-bold text-lg">This is heading</span>
                  <span>⬇️</span>
               </div>
               <div>
                {showItems && <p>lorem50</p> }
                </div>
            </div>
        </div>
    )

}

export default Contact;