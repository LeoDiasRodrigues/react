import './style.css';
import { useState } from 'react';

export default function Calculadora() {
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);
    const [resultado, setResultado] = useState(0);

    const somar = () => setResultado(Number(num1) + Number(num2));
    const subtrair = () => setResultado(Number(num1) - Number(num2));
    const multiplicar = () => setResultado(Number(num1) * Number(num2));
    const dividir = () => {
        if (Number(num2) === 0) {
            setResultado("Erro (divisão por 0)");
        } else {
            setResultado(Number(num1) / Number(num2));
        }
    };

    return (
        <div className='pagina'>
            <h1>Calculadora</h1>
            
            <div className="inputs">
                <input 
                    type="number" 
                    value={num1} 
                    onChange={(e) => setNum1(e.target.value)} 
                />
                <input 
                    type="number" 
                    value={num2} 
                    onChange={(e) => setNum2(e.target.value)} 
                />
            </div>

            <div className="botoes">
                <button onClick={somar}>+</button>
                <button onClick={subtrair}>-</button>
                <button onClick={multiplicar}>*</button>
                <button onClick={dividir}>/</button>
            </div>

            <div className="resultado">
                <h3>Resultado: {resultado}</h3>
            </div>
        </div>
    );
}