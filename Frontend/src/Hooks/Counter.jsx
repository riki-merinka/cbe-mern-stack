import {useState} from "react"
import React from 'react'

function Counter() {

    const [counter,setCounter]=useState(0)
    // if(40>30){
    //     const handleSubmit=()=>{
    //         console.log("check")
    //     }
    // }
    // handleSubmit()
    const handleDecrement=()=>{
        console.log("decreament clicked")
        setCounter(counter-1)
    }
    const handleIncreament=()=>{
         console.log("increament clicked")
          setCounter(counter+1)
         
    }
     
  return (
    <div><button onClick={handleDecrement}>-</button>
        <span>{counter}</span>
        <button onClick={handleIncreament}>+</button>
        {/* OR */}
        {/* <button onClick={setCounter(counter+1)}>+</button> */}
        </div>
  )
}

export default Counter