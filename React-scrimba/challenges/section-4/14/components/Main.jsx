import React from "react";
import IngredientList from "./IngredientList";
import ClaudeRecipe from "./ClaudeRecipe";
import {getRecipeFromChefClaude, getRecipeFromOpenRouter} from "../ai";

export default function Main() {

    const [ingredients, setIngredients] = React.useState([])
    const [recipe, setRecipe] = React.useState('')

    function addIngredient(formData) {
        const newIngredient = formData.get('ingredient')
        setIngredients([...ingredients, newIngredient])
    }

    const recipeSection = React.useRef(null)

    React.useEffect(() => {
        if (recipe !== '' && recipeSection.current !== null) {
            recipeSection.current.scrollIntoView({behavior:'smooth'})
        }
    }, [recipe])

    async function getRecipe() {
        console.log('make request to ai')
        let generatedRecipeMarkdown = await getRecipeFromOpenRouter(ingredients)
        if (generatedRecipeMarkdown === '' || generatedRecipeMarkdown === 'No recipe returned, try again.') {
            generatedRecipeMarkdown = 'no recipe'
        }
        setRecipe(generatedRecipeMarkdown)
    }

    let hasElements = ingredients.length > 0

    let ingredientsSection = <IngredientList ref={recipeSection} ingredients={ingredients}
                                             getRecipe={getRecipe}></IngredientList>

    return (
        <main>
            <form className="add-ingredient-form" action={addIngredient}>
                <input name="ingredient" aria-label="Add ingredient" type="text" placeholder="e.g tomato"/>
                <button>Add ingredient</button>
            </form>
            {hasElements ? ingredientsSection : null}
            {recipe !== '' && <ClaudeRecipe recipe={recipe}></ClaudeRecipe>}
        </main>
    )
}