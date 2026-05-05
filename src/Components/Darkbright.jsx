import React from 'react'
import { useState } from 'react'
const Darkbright = () => {
  const [mode, setMode] = useState("white")
  return (
    <div style={{ backgroundColor:mode === "white" ? "white" : "black", color: mode === "white" ? "black" : "white", }}>
      <h1>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam, aut. Non exercitationem quae, mollitia, reiciendis voluptate error possimus ad deleniti aliquid adipisci itaque delectus, alias dolorem et fugiat obcaecati quis.{mode}</h1>
      <button onClick={() => setMode('white')}>Light</button>
      <button onClick={() => setMode('black')}>Dark</button>


    </div>
  )
}

export default Darkbright
