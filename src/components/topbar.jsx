import React from 'react'
import '../styles/Topbar.css'
import { Link } from 'react-router-dom'
function Topbar  ()  {
  return (

    <div className="topbar">
      <h1>Pacific Express</h1>
      <nav className='links'>
      <Link to='/'>Home</Link>
      <Link to='/Tracking'>Tracking</Link>
      <Link to='/About'>About</Link>
      <Link to='/Services'>Services</Link>
      <Link to='/Contact'>Contact</Link>
      </nav>
      <button className='btn1'>Get Started</button>
    
    </div>

  )
}

export default Topbar
