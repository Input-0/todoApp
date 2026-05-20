import React, { useReducer, useState } from "react";

let initialState = {
  count:0,
  input:"",
  result:""
}


function reducer(state,action){

  switch(action.type){
    case "increment":
      return {...state ,count:state.count+1}
    case "decrement":
      return {...state ,count:state.count-1}
    case "setInput":
      return {...state ,input:action.payload}
    case "setResult":
      return {...state,result:state.input}
  }

  


}

const Reducer = () => {
  let [state,dispatch]  = useReducer(reducer,initialState)
  console.log(state);
  


  
  return (
    <div>
      <h2>{state.count}</h2>
      <h2>Result:{state.result}</h2>
      <input type="text" value={state.input} onChange={(e) =>dispatch({type:"setInput",payload:e.target.value}) } />
      <button onClick={() => dispatch({type:"setResult"})}>search</button>
      <button onClick={() => dispatch({type:"increment"})}>+</button>
      <button onClick={() => dispatch({type:"decrement"})}>-</button>
    </div>
  )
};

export default Reducer;
