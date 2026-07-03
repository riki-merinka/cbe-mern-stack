import React from 'react'
import "../Styles/bottomnav.css"
import {bottomState} from "../assets/cardData.js"
import { NavLink } from 'react-router-dom'
function BottomNav() {
  return (
    <div className='bottom-nav'>
        {
            bottomState.menus.map((menu,index)=>{
                const Icon=menu.icon
                return <NavLink to={menu.path} className="nav-link" key={index}>
                    <Icon/>
                   <span>{menu.title}</span>
                </NavLink>
            })
        }

    </div>
  )
}

export default BottomNav