import React from 'react'
import { useState } from 'react'
const Backgroundcolor = () => {
    const[color,setColor] = useState("black")
  return (
    <div style={{backgroundColor:color, height:'100vh'}}>
      <button onClick={()=>setColor('green')}>Green</button>
            <button onClick={()=>setColor('blue')}>Blue</button>
            <button onClick={()=>setColor('pink')}>pink</button>

      <button onClick={()=>setColor('black')}>Black</button>

    </div>
  )
}

export default Backgroundcolor
