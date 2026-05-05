import React from 'react'
import { Link, NavLink } from "react-router-dom"
import '../src/App.css';
const Navbar = () => {
  return (
    <div>
      <button>
        <NavLink className={({ isActive }) => isActive ? "active" : ""} to={"/Home"}>Home</NavLink>
      </button>
      <button>
        <NavLink className={({ isActive }) => isActive ? "active" : ""} to={'/About'}>
          About </NavLink></button>
      <button>
        <NavLink className={({ isActive }) => isActive ? "active" : ""} to={'/'}>Not Found</NavLink>
      </button>
    </div>
  )
}

export default Navbar
