import {languages} from "./languages";
import React from "react";
import clsx from 'clsx';
import {getFarewellText} from './util'

export default function App() {

    const [currentWord, setCurrentWord] = React.useState('react')
    const [guess, setGuess] = React.useState([])

    let wrongGuessCount = guess.filter((l) => !currentWord.includes(l)).length;
    let isGameWon = currentWord.split('').every(l => guess.includes(l))
    let isGameLost = wrongGuessCount >= languages.length - 1
    let isGameOver = isGameLost || isGameWon
    let lastGuessLetter = guess[guess.length - 1]
    let isLastGuessIncorrect = lastGuessLetter && !currentWord.includes(lastGuessLetter)

    const alphabet = 'abcdefghijklmnopqrstuvwxyz'

    //console.log(wrongGuessCount)
    let languagesChips = languages.map((l, index) => {
        let lost = false;
        const styles = {
            backgroundColor: l.backgroundColor,
            color: l.color
        }
        let isLanguageLost = index < wrongGuessCount
        let className = clsx('chip', isLanguageLost && 'lost')
        return (<span key={l.name} className={className} style={styles}> {l.name}</span>)
    })

    function newGuess(letter) {
        setGuess((prevState) => prevState.includes(letter) ? prevState : [...prevState, letter])
    }

    let alphabetButtons = alphabet.split('').map((a) => {
        let isGuessed = guess.includes(a)
        let isCorrect = isGuessed && currentWord.includes(a)
        let isWrong = isGuessed && !currentWord.includes(a)
        let className = clsx({
            correct: isCorrect,
            wrong: isWrong
        })
        return (
            <button disabled={isGameOver} className={className} onClick={() => newGuess(a)} key={a}>{a.toUpperCase()}</button>
        )
    })

    let currentWordLetters = currentWord.split('').map((c, index) => {
        return (<span key={index}>{guess.includes(c) ? c.toUpperCase() : null}</span>)
    })

    function getStatus() {
        if (!isGameOver && isLastGuessIncorrect) {
            let message = getFarewellText(languages[wrongGuessCount - 1].name)
            return (<>
                    <p>{message}</p>
                </>
            )
        }
        if (!isGameOver) {
            return null
        }
        let title = isGameWon ? 'You Win!' : 'GameOver!';
        let message = isGameWon ? 'Well done' : 'You Lose! Better start learning Assembly';


        return (<>
                <h2>{title}</h2>
                <p>{message}</p>
            </>
        )
    }

    return (
        <main>
            <header>
                <h1>Assembly: Endgame</h1>
                <p>Guess the word in under 8 attempts to keep the programming world safe from Assembly!
                </p>
            </header>
            <section
                className={clsx('game-status ', isGameWon && 'won', isGameLost && 'lost', isLastGuessIncorrect && 'farewell')}>
                {
                    getStatus()
                }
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
            {
                (isGameOver) && <button className='new-game'>New Game</button>
            }

        </main>
    )
}