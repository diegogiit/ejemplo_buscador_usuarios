import { useState } from 'react'
import Header from "./Header"
import './App.css'

function App() {
  

  return (
    <div className="App">
     <Header/>
    <h2 id = "buscador">Buscador</h2>
    <input 
    id="query" 
    type="text" 
    placeholder="Escribir usuario a buscar"
    />
    <button id="botonsearch"></button>
    </div>
   
   )
}

export default App
