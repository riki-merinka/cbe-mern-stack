import React,{useState} from 'react'
import LOGO from "../assets/image.png"
import {EyeOff ,Eye,Copy} from "lucide-react"
import "../Styles/Homecard.css"
import {useUserContext} from "../Contexts/UserContext"
function Homecard() {
  const {state}=useUserContext()
    const [isBalanceVisible,setIsBalanceVisible]=useState(false)
    const [balance,setBalance]=useState(state.user.balance)
    const [accountNumber,setAccountNumber]=useState(state.user.accountNumber)
  return (
    
    <div className='homeCard-contanaier'>
        <div className='logo_contanaier'>
           <img src={LOGO} width={50} height={50} alt='LOGO' />
           <div className='moto'>
            <span>Commercial Bank Of Ethiopia</span>
            <span>The Bank You Can Always Rely On! </span>
                </div>
            </div>
            <div className='card-bottom'>
              <h2>Balance</h2>
            <div>
                {isBalanceVisible ? <span>{balance} </span> : <span>**** </span>}
                <span className='br'>Br</span>
                {isBalanceVisible ? <EyeOff onClick={() => setIsBalanceVisible(false)} />
                 : <Eye onClick={() => setIsBalanceVisible(true)} />}
            </div>
            <div className='account-container'>
            {isBalanceVisible?<div>
            <span>{accountNumber}</span> 
            <Copy />
            </div>: <span>1000******4670</span> }
            </div>
            </div>
            
        </div>
  )
}

export default Homecard