import React from 'react'

const App = () => {
  let msg="Welcome to React"

  const showMGS=(msg)=>{
    alert(msg)
    
  }
  return (
    <div>
      <h1>React App 19</h1>
      <button onClick={()=>showMGS(msg)} className='border-2 border-red'>ShowMSG</button>
    </div>
  )
}

export default App