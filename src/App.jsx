import Home from "./pages/Home"
import Visited from "./pages/Visited"
import Favorites from "./pages/Favorites"
import React from "react"
import {BrowserRouter, NavLink, Route, Routes} from "react-router-dom"
import Navbar from "./components/Navbar"
import "./App.css"

function App() {


  return (
    <>
    <Navbar>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/Favourites">Favourites</NavLink>
      <NavLink to="/Visited">Visited</NavLink>
    </Navbar>

    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="/Favourites" element={<Favorites/>} />
      <Route path="/Visited" element={<Visited/>} />


    </Routes>
     

    </>
  )
}

export default App
