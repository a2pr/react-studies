import ClaudeRecipe from "./ClaudeRecipe";

export default function IngredientList(props) {

    let elements = props.ingredients.map(i => (<li key={i}>{i}</li>))
    return (
        <section>
            <h2>Ingredients on hand:</h2>
            <ul aria-live='polite'>
                {elements}
            </ul>
            {elements.length > 1 && <div>
                <div ref={props.ref}>
                    <h3>Ready for a recipe?</h3>
                    <p>Generate a recipe from your list of ingredients.</p>
                </div>
                <button onClick={props.getRecipe}>Get a recipe</button>
            </div>}
        </section>)
}