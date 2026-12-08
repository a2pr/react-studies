import {languages} from "./languages";
import React from "react";

export default function App() {

    const [currentWord, setCurrentWord] = React.useState('react')
    const [guess, setGuess] = React.useState([])
    console.log(guess)
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'

    let languagesChips = languages.map((l) => {
        const styles = {
            backgroundColor: l.backgroundColor,
            color: l.color
        }
        return (<span key={l.name} className='chip' style={styles}> {l.name}</span>)
    })
    function newGuess(letter){
        if(!guess.includes(letter)){
            setGuess((prevState) => [...prevState, letter])
        }
    }

    let alphabetButtons = alphabet.toUpperCase().split('').map((a) => {
        return (
            <button onClick={()=>newGuess(a)} key={a}>{a}</button>
        )
    })



    let currentWordLetters = currentWord.toUpperCase().split('').map((c, index) => {
        return (<span key={index}>{c}</span>)
    })
    return (
        <main>
            <header>
                <h1>Assembly: Endgame</h1>
                <p>Guess the word in under 8 attempts to keep the programming world safe from Assembly!
                </p>
            </header>
            <section className='game-status won'>
                <h2>You Win!</h2>
                <p>Well done</p>
            </section>
            <section className='language-chips'>
                {languagesChips}
            </section>
            <section className='word'>
                {currentWordLetters}
            </section>
            <section className='keyboard'>
                {alphabetButtons}
            </section>
            <button className='new-game'>New Game</button>
        </main>
    )
}