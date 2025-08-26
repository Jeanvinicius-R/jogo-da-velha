// Criação do elemento squaser que irá compor o tabuleiro
// import { useState } from 'react';
import './App.css';


function Square({valor, onSquareClick}){
    // const [valor,setValor] = useState(null);
    // function handleClick() {
    //     setValor('X');
    // }
    return(
        <button className="Square" onClick={onSquareClick}>{valor}</button>
    )
}

export default function Tabuleiro(){
    return (
        <div>
        <div>
            <Square />
            <Square />
            <Square/>
         
        </div>

        <div>
            <Square />
            <Square />
            <Square />

        </div>

        <div>
             <Square />   
             <Square />
             <Square />
        </div>
        </div>
    )
}