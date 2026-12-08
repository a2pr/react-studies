import React from "react";

export default function ClaudeRecipe(props){
    return (
        <section>
            <h1>Cheff Claude Recommends </h1>
            {props.recipe ?? 'no recipe'}
        </section>
    )
}