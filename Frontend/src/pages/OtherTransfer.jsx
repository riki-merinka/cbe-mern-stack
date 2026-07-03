
import React from 'react'
import { ChevronRight,ArrowLeft,Search } from 'lucide-react'
import { othertransferData } from '../assets/cardData'
import "../Styles/OtherTransfer.css"
function  OtherTransfer() {
  return (
    <div className='trans-container'>
      <div className="trans-header">
        <ArrowLeft className="back-arrow" size={24} />
        <h2>Other Transfers</h2>
        <Search className="search-icon" size={24}  />
      </div>

      <div className="lists">
        {othertransferData.map((item, index) => {
          const IconComponent = item.icon; 
           return (
            <div key={index} className="item">
              <div className="left">
                <div className="icon-wrapper">
                  {IconComponent && <IconComponent size={22} color="#6200ee" />}
                </div>
                <div className="text-wrapper">
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>
              </div>
              <div className="right">
                <ChevronRight className="pointing" size={20} />
              </div>
            </div>
          );
        })}
      </div>

      

    </div>
  )
}

export default OtherTransfer