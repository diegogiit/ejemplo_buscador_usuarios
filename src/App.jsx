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

  async function Buscar(parametro) {
  setError(null);          // limpia el error anterior
  if (CONFIG.use_server) {
    try{
      let queryparams;
      if(parametro=== "all"){
        queryparams = "?limit=" + CONFIG.num_items;
      }
      else{ 
        queryparams = "/search?q=" + query;
      }

    const url = CONFIG.server_url
    const response = await fetch(`${url}${queryparams}`);
    const resultado = await response.json();

    if (response.status === 200) {
    setResultado(resultado.users);
    } else {
    setResultado(null);
    setError(resultado.error);
    }} catch(error){
      console.log(error);
    }
  } 
  else { 
    setResultado(mock1.users);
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
    <button id="botonsearch"  onClick={()=>Buscar()}>Buscar</button>
    <button id="botonall"  onClick={()=>Buscar("all")}>Ver Todos</button>

    {resultado && <Resultados resultado={resultado}/>}
    </div>
   
   );
}

export default App;
