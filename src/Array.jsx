import React, { useState } from 'react';

const App = () => {
  const [numbers, setNumbers] = useState([1, 2, 3, 4, 5]);
  const [numbers , setNumbers]=useState([
    {id:1,num:1},
    {id:2 ,num:2},
    {id:3,num:3}
  ]
);


  return (
    <div>
      <h2>List of Numbers</h2>

      {numbers.map((num, index) => (
        <h2 key={index}>
          {index} → {num +2}
        </h2>
      ))}
    </div>
  );
};

export default App;