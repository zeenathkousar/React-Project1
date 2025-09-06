import React from 'react'
import { Link,NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
        <Link to='/h'>Home</Link>
        <br /> 
        <Link to='/ab'>About</Link>
        <br />
        <Link to='/con'>Contact</Link>
        <br/> 
        <Link to='/todo'>TodoList</Link>



    </div>
  )
}

export default Navbar
