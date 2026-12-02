
import React, { useState } from 'react'

const App = () => {
  // let name="KIET";  1.
  let initName={
    id:1,name:"KIET"
  }
  const [nameObj , setName]=useState(initName);
  function changeName(newname){
    // name=newname
    
    setName("Kiet MCA")
    console.log(name);
    
  }
  return (
    <div>
      <h1>Name:{name}</h1>
      {/* <button onClick={alert("Ckicl in alert")}>click me</button> */}
      <button onClick={()=>changeName("KIET MCA")}> Change Name </button>
    </div>
  )
}

export default App