import Header from "./Header"
import Resultados from './Resultados'
import CONFIG from "./config/config.js";
import { useState } from 'react'
import './App.css'
import {mock1}  from "./constants/users.js";

function App() {
  const  [query, setQuery] = useState(""); //componente controlado
  const  [resultado, setResultado] = useState(null); //estado de la aplicación
  const  [error, setError] = useState(null)

function handleBuscar() {
setResultado(mock1.users)
}



  async function handleBuscarTodos() {
  setError(null);          // limpia el error anterior
  if (!CONFIG.use_server) {
    setResultado(mock1.users);
  } else {
    const url = 'https://dummyjson.com/users'
    const response = await fetch(url);
    const json = await response.json();

    if (response.status === 200) {
    setResultado(json.users);
    } else {
    setResultado(null);
    setError(json.error);
    }
  }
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
    <button id="botonsearch"  onClick={()=>handleBuscar()}>Buscar</button>
    <button id="botonall"  onClick={()=>handleBuscarTodos()}>Ver Todos</button>

    {resultado && <Resultados resultado={resultado}/>}
    </div>
   
   );
}

export default App;
