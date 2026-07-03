import React from 'react'
import {Dot} from "lucide-react"
import "../Styles//Menu.css"
import {menuData} from"../assets/cardData.js"
import { NavLink } from 'react-router-dom'
// import Cards from "./UI/Cards.jsx"
function  Menu() {
  return (
    <div className='menu'>
        <div className='serviece'>
            <Dot className='dot'/>
          <span>Serviece</span>
        </div>
        <div className='card-container'>
             {
                menuData.data.map((D)=>{
                  const Icon=D.icon
                  console.log(Icon)
                  return <NavLink className='card' to={D.path}>
                     <Icon className='icon' size={24}/>
                   <h3>{D.title}</h3>
                  </NavLink>
                })
            }        
         
        </div>
    </div>
  )
}

export default Menu