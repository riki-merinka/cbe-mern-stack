// step -1
import { useContext,createContext, Children, useState } from "react";
// step -2 create your context
 const UserContext = createContext()

// step-3 create context provider

export const UserContextProvider=({children})=>{
    const setUser = (data)=> {
        setState(data)
    }
    const [state,setState] = useState(()=>{
        let savedUser=localStorage.getItem("user")
        if(savedUser){
            return {user:JSON.parse(savedUser)}
        }
        return {user:null}
    })
    return <UserContext.Provider value={{state,setUser}}>
        {children}
    </UserContext.Provider>
}

export const useUserContext =()=>{
    return useContext(UserContext)
}
