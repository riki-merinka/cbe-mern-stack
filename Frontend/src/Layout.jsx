import React from 'react'
import Header from './componentes/Header'
import Footer from './componentes/Footer'
import BottomNav from './componentes/BottomNav'
import "./Styles/Layout.css"
function Layout({children}) {
  return (
    <div className='layout-container'>
        {/* <Header></Header> */}
        <main className='layout-main'>{children}</main>
        {/* <Footer></Footer> */}
        <BottomNav></BottomNav>

    </div>
  )
}

export default Layout