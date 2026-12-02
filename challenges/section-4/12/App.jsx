import WindowTracker from "./WindowTracker"
import React from "react";

export default function App() {
    /**
     * Challenge:
     * 1. Create state called `show`, default to `true`
     * 2. When the button is clicked, toggle `show`
     * 3. Only display `<WindowTracker>` if `show` is `true`
     */

    const [show, setShow] = React.useState(true)
    function toggleShow(){
        setShow((prev)=> !prev)
    }
    return (
        <main className="container">
            <button onClick={toggleShow}>
                Toggle WindowTracker
            </button>
            {show && <WindowTracker/>}
        </main>
    )
}