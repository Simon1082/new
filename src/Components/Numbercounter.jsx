import React from 'react'
import { useState } from 'react'
const Numbercounter = () => {
    const [number,setNumber] = useState(0)  
  return (
    <div>
        <h1>{number}</h1>
      <button onClick={()=>setNumber(number+1)}>increment</button>
      <button onClick={()=>setNumber(number-1)}>decrement</button>
    </div>
  )
}



export default Numbercounter
