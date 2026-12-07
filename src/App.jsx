import Header from "./Header"
import Resultados from './Resultados'
import { useState } from 'react'
import './App.css'
import {mock1}  from "./constants/users.js";

function App() {
  const  [query, setQuery] = useState(""); //componente controlado
  const  [resultado, setResultado] = useState(null); //estado de la aplicación
 
 
  const llamaServidor = () => {
     setResultado(mock1.users)
  }
    
    
  return (
    <div>
     <Header/>
    <h2 id = "buscador">Buscador</h2>
    <input 
    id="query" 
    type="text" 
    placeholder="Escribir usuario a buscar"
    value={query}
    onChange={e=> setQuery(e.target.value)}
    />
    <button id="botonsearch"  onClick={()=>llamaServidor()}>Buscar</button>

    {resultado && <Resultados resultado={resultado}/>}
    </div>
   
   );
}

export default App;
