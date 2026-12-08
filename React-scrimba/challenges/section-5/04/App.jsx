import Die from "./Die";
import React from "react";
import {nanoid} from 'nanoid'

export default function App() {
    function generateAllNewDice() {
        let randomNumbers = [];
        for (let i = 0; i < 10; i++) {
            randomNumbers.push(
                {id: nanoid() ,value: Math.ceil(Math.random() * 6), isHeld: false}
            );
        }
        return randomNumbers
    }

    const [dice, setDice] = React.useState(generateAllNewDice())


    function hold(id){
        console.log(id)
    }

    let dies = dice.map((n) => {
        return <Die key={n.id} value={n.value} isHeld={n.isHeld} onClick={hold} id={n.id}></Die>
    })

    function newRoll() {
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