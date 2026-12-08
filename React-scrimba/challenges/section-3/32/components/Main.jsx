import React from "react";
import IngredientList from "./IngredientList";
import ClaudeRecipe from "./ClaudeRecipe";

export default function Main() {

    const [ingredients, setIngredients] = React.useState([
        'all the main spices', 'pasta', 'ground beef', 'tomato paste'
    ])
    const [recipeShown, setRecipeShown] = React.useState(false)

    function addIngredient(formData) {
        const newIngredient = formData.get('ingredient')
        setIngredients([...ingredients, newIngredient])
    }

    function toggleRecipeShown() {
        setRecipeShown((prev) => !prev)
    }

    let hasElements = ingredients.length > 0

    let ingredientsSection = <IngredientList ingredients={ingredients}
                                             toggleRecipeShown={toggleRecipeShown}></IngredientList>

    //console.log(import.meta.env.VITE_ANTHROPIC_KEY)
    //console.log(import.meta.env.VITE_HUGGING_KEY)
    return (
        <main>
            <form className="add-ingredient-form" action={addIngredient}>
                <input name="ingredient" aria-label="Add ingredient" type="text" placeholder="e.g tomato"/>
                <button>Add ingredient</button>
            </form>
            {hasElements ? ingredientsSection : null}
            {recipeShown && <ClaudeRecipe></ClaudeRecipe>}
        </main>
    )
}