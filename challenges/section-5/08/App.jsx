import Die from "./Die";
import React from "react";
import {nanoid} from 'nanoid'
import Confetti from 'react-confetti'

export default function App() {

    const [dice, setDice] = React.useState(() => generateAllNewDice())
    const rollBtn = React.useRef(null)

    let gameWon = dice.every((d) => d.isHeld) && dice.every((d) => d.value === dice[0].value)
    React.useEffect(() => {
        if (gameWon) {
            console.log('change focus')
            rollBtn.current.focus()
        }
    }, [gameWon])

    function generateAllNewDice() {
        let randomNumbers = [];
        for (let i = 0; i < 10; i++) {
            randomNumbers.push(
                {id: nanoid(), value: Math.ceil(Math.random() * 6), isHeld: false}
            );
        }
        return randomNumbers

    }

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
        if (gameWon) {
            setDice(generateAllNewDice())
        }
        setDice(oldDice => oldDice.map(die => {
            return die.isHeld
                ? die
                : {...die, value: Math.ceil(Math.random() * 6)}
        }))
    }

    return (
        <main>
            {gameWon ? <Confetti/> : null}
            <div aria-live='polite' className="sr-only">
                {gameWon && <p> Congratz you won</p>}
            </div>
            <h1 className="title">Tenzies</h1>
            <p className="instructions">Roll until all dice are the same. Click each die to freeze it at its current
                value between rolls.</p>
            <div className="dice-container">
                {dies}
            </div>
            <button ref={rollBtn} className='roll-dice'
                    onClick={newRoll}>{gameWon ? 'New Game' : 'New Roll'}</button>
        </main>
    )
}