import React from 'react'
import { useState } from 'react'
import { ArrowLeft,QrCode ,IdCard,Banknote, Eye, EyeOff  } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import "../Styles/CBETransfer.css"
import "../Styles/ConfirmModal.css"
import { Api } from '../Lib/Api'
import { useUserContext} from "../Contexts/UserContext"

function CBETransfer() {
    const navigate =useNavigate()
    const [receiverName ,setReceiverName] = useState("")
    const [openConfirmModal ,setOpenConfirmModal] = useState(false)
    
    const [accountNumber ,setAccountNumber] = useState("")
    const [amount ,setAmount] = useState("")
    const [isBalanceVisible,setIsBalanceVisible]=useState(false)
    const [transferDetails ,setTransferDetails] = useState({receiverName:""})
    const {state}=useUserContext()
     const handleSubmit = async(e) =>{
        e.preventDefault()
        const accountRegx=/^\d{13}$/
      if(!accountRegx.test(accountNumber)){
          alert("account not valid")
        return
     
      }
     if(amount <=0){
        alert("please use valid amount")
        return
     }
     try {
        // send user data to backend
        const response=await Api.post("/api/confirmation",
         {receiverAccount:accountNumber,amount:Number(amount),reason:"transfer"})  
        console.log(response.data)
        setTransferDetails({
          receiverName:response.data.receiverName  
        })
        // enable modal visibility here
         setOpenConfirmModal(true)
     } catch (error) {
        console.log(error)
     }
    }
    const handleFinalTransfer = async () =>{
      try {
        const response=await Api.post("/api/createTransaction",
           {receiverAccount:accountNumber,amount:amount,reason:"Transfer"})
           console.log(response)
            //  setOpenConfirmModal(false)
        alert("Transfer successful")
      } catch (error) {
        console.log("Transfer failed:",error)
      }

    } 
         return (
    <div className='cbe-cont'>
        <div className='cbe-header'>
            <button onClick={()=>navigate(-1)} className='cbe-back-btn'>
                 <ArrowLeft color='#fff' size={24}/>
            </button>
            <h2 className='cbe-title'>CBE Transfer</h2> 
        </div>
        <div className='cbe-card'>
            <div className='cbe-account'>
                <p className='label'>From Account</p>
                 <p className='name'>Wadiah Women sa -1********1234</p>
                 <div className='balance-wrapper'>
                    <p className='balance'>
                        {isBalanceVisible ? "68,700.00 ETB" : "....."}</p>
                        {isBalanceVisible ? (<EyeOff className='eye-icon' size={16} 
                        onClick={ ()=> setIsBalanceVisible(false)}/>
                        ) : (
                        <Eye className='eye-icon' size={16} 
                        onClick={ ()=> setIsBalanceVisible(true)} />
                        )}
             </div>
            </div>
         </div>
            {/* <div className='cbe-transfer-home-cont'> */}
              <form onSubmit={handleSubmit}>
                <div className='cbe-input-cont'>
                <div className='cbe-input-wrapper'>
                    <IdCard className='cbe-icon-left' size={20} color='#8a8a8a'/>
                  <input className='cbe-input' type="text" placeholder='Account Number' 
                  value={accountNumber} onChange={(e)=> setAccountNumber(e.target.value)} />
                  <QrCode className='cbe-icon-right' size={20} color='#c67bde'/>
                </div>
                <div className='cbe-input-wrapper'>
                    <Banknote  className='cbe-icon-left' size={20} color='#8a8a8a'/>
                    <input className='cbe-input' type="number" placeholder='Amount' 
                  value={amount} onChange={(e)=> setAmount(e.target.value)} />
                </div>
                <button className='add-btn'>
                    <span className='add-remark'>+ Add remark</span>
                    <span className='default-text'>*Default: MB transfer</span>
                </button>
                <button className='cbe-continue-btn'>Continue</button>
            </div>
            </form>
            {/* </div> */}
            
        {openConfirmModal && (
            <div onClick={()=>setOpenConfirmModal(false)} className='modal-overlay'>
                <div className='modal-card'>
                    <div className='modal-drag'></div>
                    <h3 className='modal-title'>Please Confirm</h3>
                    <div className='modal-body'>
                        <div className='modal-row'>
                            <span className='modal-lable'>From</span>
                           <div className='value-group'>
                            <span className='modal-name'>{state.user.fullName}</span>
                            <small className='value-acc'>1********
                              {state.user.accountNumber[9]}
                              {state.user.accountNumber[10]}
                              {state.user.accountNumber[11]}
                              {state.user.accountNumber[12]}

                            </small>
                            </div> 
                        </div>
                        <div className='modal-row'>
                            <span className='modal-lable'>To</span>
                            <div className='value-group'>
                               <span className='modal-name'>{transferDetails.receiverName}</span>
                               <small className='value-acc'>1********
                                {accountNumber[9]}
                                {accountNumber[10]}
                                {accountNumber[11]}
                                {accountNumber[12]}
                               </small>
                            </div>
                        </div>
                        <div className='modal-row'>
                            <span className='modal-lable'>Total amount</span>
                             <span className='value-amount'>{amount} 
                              <sub className='value-amount'>ETB</sub>
                             </span>
                        </div>
                    </div>
                    <div className='modal-actions'>
                      <button type='button' className='modal-btn1' 
                      onClick={()=> setOpenConfirmModal(false)}>
                        Cancle
                      </button>
                          <button type='button' className='modal-btn2' 
                      onClick={handleFinalTransfer}>
                        Continue
                      </button>
                     </div>
                </div>
            </div> )} 
         </div>
  )}

export default CBETransfer;