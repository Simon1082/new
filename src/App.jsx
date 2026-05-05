// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
// import Abcd from './Components/Abcd'
// import Useeffect from './Useeffect'
// import Numbercounter from './Components/Numbercounter'
// import Backgroundcolor from './Components/Backgroundcolor'
// import Darkbright from './Components/Darkbright'
// import Useeffect2 from './Useeffect2'
// function App() {

//   const a = "this is props data";
//   return (
//     <>
//     <Useeffect2 />
//      <Darkbright />
//       <Backgroundcolor />
//       <Abcd data={a} />
//  simo rimjhim jebdkfjwefkjewnbfj,we
//       <Numbercounter/>

//             <Useeffect/>

//     </>
//   )
// }

// export default App

import React from 'react'
import Home from './Home';
import About from './About';
import NotFound from './NotFound';
import Navbar from './Navbar';
import { BrowserRouter, Routes, Route } from "react-router-dom";
const App = () => {
  return (
    <div>
      <BrowserRouter>
      <Navbar />
        <Routes>
          <Route exact path='/Home' element={<Home />} />
          <Route exact path='/About' element={<About />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App


