import React from "react";

export default function App() {
    const [starWarsData, setStarWarsData] = React.useState(null)
    const [count, setCount] = React.useState(1)

    React.useEffect(function () {
        console.log('fetch data for id:' + count)
        fetch('https://swapi.dev/api/people/' + count)
            .then(res => res.json())
            .then(data => setStarWarsData(data))
    }, [count])

    return (
        <div>
            <h2>the count is {count}</h2>
            <button onClick={() => setCount(prevCount => prevCount + 1)}>Get next character</button>
            <pre>{JSON.stringify(starWarsData, null, 2)}</pre>
        </div>
    )
}