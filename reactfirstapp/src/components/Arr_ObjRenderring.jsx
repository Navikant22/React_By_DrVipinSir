import React from 'react'

const Arr_ObjRenderring = () => {
  let name

  let lang=[
    {id: 1 , name :"java"},
    {id : 2 ,name :"Javascript"} , 
    {id : 3 , name:"Python"} ,
    {id:4 ,name:"C lang"} ,
    {id:5,name: "Java"},
     {id:6,name: "Java"}

  ];


  return (
    
    <div>
      <h2>Object Renderring</h2>
       <h3>
        {
          lang.map((item)=>(
            <li key={item.id}>Name: {item.name}  </li>
          ))
        }
      </h3> 


       {/* <h1>Array Renderring</h1>
      <h2>Name: {name}</h2> 
       {
        lang.map((item,index)=>(
        <li key={index}> {item} </li>
        ))
      } */}
    </div> 
  )
}

export default Arr_ObjRenderring;