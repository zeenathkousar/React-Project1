import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Navbar'
import { Route,Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import TodoApp from './TodoApp'

function App() {

  return (
    <>
    <h1>Hello React Application</h1>
    {/* <Navbar/> */}
    <Routes>
      <Route path='/h' element={<Home/>}/>
      <Route  path='/ab' element={<About/>}/>
      <Route path='/con' element={<Contact/>}/>
      <Route path='/todo' element={<TodoApp/>}/>
    </Routes>
    </>
  )
}

export default App
