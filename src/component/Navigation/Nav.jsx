import React, { useRef } from 'react'
import "./Nav.css"
import { Link } from "react-scroll"

const Nav = () => {
    let menu= useRef()
    let mobile= useRef()
  return (
    <nav>
      <h1>PORTFOLIO</h1>
      <ul className='desktopmenu'>
        <li>
          <Link to='home' activeClass='active' smooth={true} spy={true} duration={500}>
            Home
          </Link>
        </li>

        <li>
          <Link to='about' activeClass='active' smooth={true} spy={true} duration={500}>
            About
          </Link>
        </li>

        <li>
          <Link to='contact' activeClass='active' smooth={true} spy={true} duration={500}>
            Contact
          </Link>
        </li>

        <li>
          <Link to='project' activeClass='active' smooth={true} spy={true} duration={500}>
            Project
          </Link>
        </li>
      </ul>
      <div className='hamburger'ref={menu} onClick={()=>{
         mobile.current.classList.toggle("activemobile")
         menu.current.classList.toggle("activeham")
      }}>
        <div className='ham'></div>
        <div className='ham'></div>
        <div className='ham'></div>
      </div>
       <ul className='mobilemenu' ref={mobile}>
        <li>
          <Link to='home' activeClass='active' smooth={true} spy={true} duration={500}>
            Home
          </Link>
        </li>

        <li>
          <Link to='about' activeClass='active' smooth={true} spy={true} duration={500}>
            About
          </Link>
        </li>

        <li>
          <Link to='contact' activeClass='active' smooth={true} spy={true} duration={500}>
            Contact
          </Link>
        </li>

        <li>
          <Link to='project' activeClass='active' smooth={true} spy={true} duration={500}>
            Project
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Nav
