import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import Nav from './components/Nav bar/Nav'
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './components/HOME/Home';
import { Routes, Route } from "react-router";
import User from './components/User/User';
import About from './components/About/About';



function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/user" element={<User />} />
        <Route path="*" element={<div>Not Found</div>} />

      </Routes>
    </>
  )
}

export default App
