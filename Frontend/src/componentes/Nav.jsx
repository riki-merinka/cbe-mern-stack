import React from 'react'
import {Menu ,RotateCw }from "lucide-react"
import "../Styles/nav.css"
function Nav() {
  return (
    <div className='nav-container'>
       <Menu className='icon'/>
       <div className='nav-right'>
        <button className='icon'>Amh</button>
        <RotateCw className='icon'/></div>
    </div>
  )
}

export default Nav