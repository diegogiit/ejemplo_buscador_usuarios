import { useState } from 'react'
import Header from "./Header"
import './App.css'

function App() {
  

  return (
    <div className="App">
     <Header/>
    <h2 id = "buscador"></h2>
    <input id="query"/>
    <button id="botonsearch"></button>
    
    
    </div>
   
   )
}

export default App
