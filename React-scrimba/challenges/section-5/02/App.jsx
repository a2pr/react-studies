import Die from "./Die";
import React from "react";

export default function App(){
    function generateAllNewDice(){
        let randomNumbers = [];
        for(let i =0; i<10; i++){
            randomNumbers.push(Math.ceil(Math.random() * 6));
        }
        return randomNumbers
    }
    const [dice, setDice] = React.useState(generateAllNewDice())

    let dies = dice.map((n)=>{
        return <Die value={n}></Die>
    })

    function newRoll(){
        setDice(generateAllNewDice())
    }
    return (
        <main>
            <div className="dice-container">
                {dies}
            </div>
            <button className='roll-dice' onClick={newRoll}>New Roll</button>
        </main>
    )
}