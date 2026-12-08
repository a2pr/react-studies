import Die from "./Die";

export default function App(){
    function generateAllNewDice(){
        let randomNumbers = [];
        for(let i =0; i<10; i++){
            randomNumbers.push(Math.ceil(Math.random() * 6));
        }
        return randomNumbers
    }

    console.log(generateAllNewDice())

    return (
        <main>
            <div className="dice-container">
                <Die value={1}></Die>
                <Die value={1}></Die>
                <Die value={1}></Die>
                <Die value={1}></Die>
                <Die value={1}></Die>
                <Die value={1}></Die>
                <Die value={1}></Die>
                <Die value={1}></Die>
                <Die value={1}></Die>
                <Die value={1}></Die>
            </div>
        </main>
    )
}