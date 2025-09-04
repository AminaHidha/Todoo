import React from 'react'

function UsageReducer(state,action) {
    switch(action.type){
           case 'change-value':
            return {
                ...state,
                value:state.value+action.payload
            }
          
           case 'change-color':
               return {
                ...state,
                color:state. action.payload
            }
          
           
            default:
                break;
            
          
    }
}

export default UsageReducer
