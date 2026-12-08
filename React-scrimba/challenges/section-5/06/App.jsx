import Die from "./Die";
import React from "react";
import {nanoid} from 'nanoid'

export default function App() {
    function generateAllNewDice() {

        let randomNumbers = [];
        for (let i = 0; i < 10; i++) {
            randomNumbers.push(
                {id: nanoid(), value: Math.ceil(Math.random() * 6), isHeld: false}
            );
        }
        return randomNumbers
    }

    const [dice, setDice] = React.useState(generateAllNewDice())


    function hold(id) {
        setDice(prevState => {
            return prevState.map(die => {
                return die.id === id ?
                    {...die, isHeld: !die.isHeld}
                    : die
            })
        })
    }

    let dies = dice.map((n) => {
        return <Die key={n.id} value={n.value} isHeld={n.isHeld} onClick={hold} id={n.id}></Die>
    })

    function newRoll() {
        setDice(oldDice => oldDice.map(die => {
            return die.isHeld
                ? die
                : {...die, value: Math.ceil(Math.random() * 6)}
        }))
    }

    return (
        <main>
            <h1 className="title">Tenzies</h1>
            <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current value between rolls.</p>
            <div className="dice-container">
                {dies}
            </div>
            <button className='roll-dice' onClick={newRoll}>New Roll</button>
        </main>
    )
}