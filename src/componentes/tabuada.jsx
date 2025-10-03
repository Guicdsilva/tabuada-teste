import React, { use } from "react";
import { useState } from 'react'

function Tabuada(){
    const [tabuada ,setTabuada] = useState([])
function calculador(e){
    const line = '----------------------'
    const num = e.target.value
    const numeroAdd = []
      for (let n = 1; n <= 10; n++) {
      numeroAdd.push(
      <p >{n} x {num} = {n * num}</p>,
      <p>{line}</p>
    );
    }

    setTabuada(numeroAdd); // atualiza o estado
  }

return (
    <div>
    <h1>tabuada</h1>

   <div className='principal'>
    <table>
     <tr>
        <td><button value={1} onClick={calculador}>1</button></td>
        <td><button value={2} onClick={calculador}>2</button></td>
        <td><button value={3} onClick={calculador}>3</button></td>
        
     </tr>
     <tr>
        <td><button value={4} onClick={calculador}>4</button></td>
        <td><button value={5} onClick={calculador}>5</button></td>
        <td><button value={6} onClick={calculador}>6</button></td>
        
     </tr>
     <tr>
        <td><button value={7} onClick={calculador}>7</button></td>
        <td><button value={8} onClick={calculador}>8</button></td>
        <td><button value={9} onClick={calculador}>9</button></td>
        
     </tr>
    </table>
    <table className="table-dez">
    <td><button value={10} onClick={calculador}>10</button></td>
    </table>
    <div className="resultado">
        {tabuada} {/* aqui aparece a tabuada */}
      </div>
   </div>
   </div>
)
}
export default Tabuada