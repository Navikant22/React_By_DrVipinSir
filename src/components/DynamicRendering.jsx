import React from 'react'
//1. Components is a special function that always return a value 
// 2. Component always return JSX OR JSX Expression
const DynamicRendering = () => {
    let count=0;
    const mycount=()=>{
    return count > 0 ? count : "Zero"
  }
  return (
    <div>
        <h2 className={mycount()}>Count: {count}</h2>
    </div>
  )
}

export default DynamicRendering;