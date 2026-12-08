import React from "react";

export default function App() {
    const [starWarsData, setStarWarsData] = React.useState(null)
    const [count, setCount] = React.useState(0)

    React.useEffect(function () {
        console.log('fetch data')
        fetch('https://swapi.dev/api/people/1' )
            .then(res => res.json())
            .then(data => setStarWarsData(data))
    }, [])

    return (
        <div>
            <h2>the count is {count}</h2>
            <button onClick={() => setCount(prevCount => prevCount + 1)}>Add</button>
            <pre>{JSON.stringify(starWarsData, null, 2)}</pre>
        </div>
    )
}