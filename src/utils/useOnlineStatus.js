import { useState,useEffect } from "react"

const useOnlineStaus = () =>{

    const [Onlinestaus, setOnlinestatus] = useState(true)

    useEffect(() => {
        window.addEventListener("online",() => setOnlinestatus(true))
         window.addEventListener("offline",() => setOnlinestatus(false))
    },[])

    return Onlinestaus
}

export default useOnlineStaus;