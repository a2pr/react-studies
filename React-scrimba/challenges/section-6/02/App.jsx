import {languages} from "./languages";

export default function App() {

    let languagesChips = languages.map((l) => {
        const styles = {
            backgroundColor: l.backgroundColor,
            color: l.color
        }
        return (<span key={l.name} className='chip' style={styles}> {l.name}</span>)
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
        </main>
    )
}