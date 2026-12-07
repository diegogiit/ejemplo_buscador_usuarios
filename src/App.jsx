import { useState } from 'react'
import Header from "./Header"
import './App.css'

function App() {
  const  [query, setQuery] = useState(""); //componente controlado

  function llamaServidor(){
    return(
      console.log("")
    )
  }


  return (
    <div className="App">
     <Header/>
    <h2 id = "buscador">Buscador</h2>
    <input 
    id="query" 
    type="text" 
    placeholder="Escribir usuario a buscar"
    value={query}
    onchange={e=> setQuery(e.target.value)}
    />
    <button id="botonsearch"  onClick={() => llamaServidor()}>Buscar</button>
    </div>
   
   )
}

export default App
