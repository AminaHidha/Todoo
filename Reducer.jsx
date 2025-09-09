 import React, { useReducer } from 'react'
 import UsageReducer,{TYPE} from './reducers/UsageReducer'
const initalState={
    value:0,
   
}
function Reducer() {
    const [state,dispatch]=useReducer(UsageReducer,initalState)
  return (
    <div className='main'>
        <div className='parent' style={{background:state.color}}>
      <p>Count:{state.value}</p>

      <button onClick={()=>dispatch({
        type:TYPE.CHANGE_VALUE,
        payload:1
        })}>Increment</button>

      <button onClick={()=>dispatch({
        type:TYPE.CHANGE_VALUE,
        payload:-1
      })}>Decrement</button>
     
 

    
        <button onClick={()=>dispatch({
       type:TYPE.CHANGE_COLOR,
       payload:'blue'
     })}>Blue</button>

    <button onClick={()=>dispatch({
       type:TYPE.CHANGE_COLOR,
       payload:'green'
    })}>Green</button>

    </div>
    </div>
  )
}

export default Reducer




