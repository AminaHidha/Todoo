                                        //    USING ONE STATE 
 
 import React, { useReducer } from 'react'
 import UsageReducer from './reducers/UsageReducer'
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
        type:'change-value',
        payload:1
        })}>Increment</button>

      <button onClick={()=>dispatch({
        type:'change-value',
        payload:-1
      })}>Decrement</button>

     <button onClick={()=>dispatch({
       type:change-color,
       payload:'blue'
     })}>Blue</button>

    <button onClick={()=>dispatch({
       type:change-color,
       payload:'green'
    })}>Green</button>

    </div>

    </div>
  )
}

export default Reducer

//  import React, { useReducer } from 'react'
//  import UsageReducer from './reducers/UsageReducer'
// const intialState={
//     value:0
// }
// function Reducer() {
//     const[value,dispatch]=useReducer(UsageReducer,intialState)
//   return (
//     <div className='main'>
//     <div className='parent' style={{background:state.color}}>
//       <p>Count:{state.value}</p>
//       <button onClick={()=>dispatch('increment')}>Increment</button>
//       <button onClick={()=>dispatch('decrement')}>Decrement</button>
//        </div>
//     <button onClick={()=>dispatch('green')}></button>
//     <button onClick={()=>dispatch('blue')}></button>
//     </div>
//   )
// }

// export default Reducer
