import React, { useReducer } from 'react'

function ReducerCounter() {
    function counterReducer(currentState,actcounterReducerion){
    //   console.log(currentState)
    console.log(actcounterReducerion.type)
    if(actcounterReducerion.type=="DECREMENT")
        return {count:currentState.count -1}
    else {
        return {count:currentState.count +1}
    }
    }
    const [state,dispatch]=useReducer(counterReducer,{count:0})
  return (
    <div>
        <button onClick={()=>dispatch({type:"DECREMENT"})}>-</button>
        <span>{state.count}</span>
        <button onClick={()=>dispatch({type:"INCREMENT"})}>+</button>
    </div>
  )
}

export default ReducerCounter