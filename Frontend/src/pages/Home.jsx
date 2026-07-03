import React from "react";
import Header from "../componentes/Header.jsx";
import Footer from "../componentes/Footer.jsx"
import Main from "../componentes/Main.jsx";
import Nav from "../componentes/Nav.jsx"
import Homecard from "../componentes/Homecard.jsx";
import Menu from "../componentes/Menu.jsx";
import BottomNav from"../componentes/BottomNav.jsx"
import { useUserContext } from "../Contexts/UserContext.jsx";
import { useNavigate } from "react-router-dom";
import { Api } from '../Lib/Api'
import "../Styles/Logout.css"
function Home(){
    // let isMouseHover=false
    // const handleMouse=()=>{isMouseHover=true
    //     console.log(isMouseHover) }    
   const navigate =useNavigate()
    const handleLogout=async () =>{
      try {
        await Api.post("/api/logout")
      } catch (error) {
        console.error("Backend logout failed",error)
      } finally {
        localStorage.removeItem("user")
        navigate("/login")
      }}
  const {state}=useUserContext()
  console.log(state)
    return(
        <div className="wrapper">
          <div className="home-top">
            <Nav/>
          <Homecard/>
          <Menu/>
          <div  style={{ padding:"0 28px" ,marginTop:"80px"}}>
            <button onClick={handleLogout} className="logout-btn">
               Logout
            </button>
          </div>
          </div>
        </div>
    
        // <div>
        //   <Header></Header>
        //   <Main></Main>
        //   <Footer></Footer>


        // </div>

    ) 
}
export default Home