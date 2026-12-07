function Resultados(props){
return(
    <div>
        <ul id="resultados">
            {props.resultado.map(p => {
                return
                <li key={p.id}>
                 <img src={p.image} alt={p.firstName} />
                 <h5>Nombre: {p.firstName}</h5>
                 <p>Email: {p.email}</p>
                 <p>Edad: {p.age}</p>
               </li>
            })}
        </ul>
    </div>
    )
}
export default Resultados