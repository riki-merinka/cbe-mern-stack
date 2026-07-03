 import React, { useEffect, useState } from "react";
 import { useNavigate } from "react-router-dom";
 import {Api} from "../Lib/Api"
import { Phone } from "lucide-react";
import { Globe,LockKeyhole  } from "lucide-react";
import "../Styles/Login.css"
import Logo from "../assets/cbelogo.png"
import { useUserContext } from "../Contexts/UserContext";
 function Login() {
  const {setUser,state}=useUserContext()
  
    const [error,setError]=useState("")
   const [pass,setPass]=useState("")
   const [disable,setDisable]=useState(false)
   const [phone,setPhone]=useState("")
   const navigate=useNavigate()
   useEffect(()=>{
    if(state.user !=null){
    navigate("/Home")
  }
  })



const handleSubmit=async(e)=>{
  e.preventDefault()
  console.log(pass)
  if(!phone ||!pass){
    setError("phone and pass are required")
    return navigate("/Home")
  }
  const ethiopianPhoneRegex = /^(?:\+251|251|0)(9|7)[0-9]{8}$/;
  const isValid=ethiopianPhoneRegex.test(phone)
   if(!isValid){
    setError("please use valid phone number")
    return
   }
  try {
    setError(null)
     setDisable(true)
    const response=await Api.post("/api/login",{phone,pin:pass})
    setUser({user :response.data})
    localStorage.setItem("user",JSON.stringify(response.data))
    navigate("/Home")
  } catch (error) {
    setError("Invalid Credential")
    setTimeout(()=>{
    setDisable(false)
    },3000)
    
     
  }
 
   
}
return (
    // <div>
    //   <form onSubmit={handleSubmit}>
    //     <div>
    //       <input type="tel" 
    //       placeholder="Enter ur Phone"
    //       value={phone}
    //       onChange={(e)=>{
    //         setPhone(e.target.value)
    //         console.log(e.target.value)
    //       }}
    //       />
    //     </div>
    //     <div>
    //       <input type="password" 
    //       placeholder="Enter ur password"
    //       value={pass}
    //       onChange={(e)=>setPass(e.target.value)}
    //       />
    //     </div>
    //     <div>
    //      {error && <small style={{color:"red"}}>{error}</small>}
    //     </div>
        
    //      <button type="submit" disabled={disable}>Login</button>
    //   </form>
    // </div>
    <div className="login-container">
      <div className="language">
        <Globe />
        <button>EN</button>
      </div>
      <div className="login-form-container">
        
<div className="logo"><img src={Logo} alt="cbelogo"  width={60} height={60}/></div>
<p>Commercial Bank Of Ethiopia</p>
<div className="welcome-container">
  <div className="line"></div>
  <span>Welcome</span>
</div>
     <div className="login-input">
        <Phone />
        <input type="tel" value={phone} onChange={(e)=>setPhone(e.target.value)} placeholder="Phone" />

      </div>
      <div className="login-input">
        <LockKeyhole />
        <input type="password" value={pass} onChange={(e)=>setPass(e.target.value)} placeholder="PIN" />

      </div>
      
      {error && <span>{error}</span>}
      <button  onClick={handleSubmit} className="login-btn">Login</button>
      </div>

    </div>
  )

 }

export default Login