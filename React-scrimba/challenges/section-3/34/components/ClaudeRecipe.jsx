import React from "react";
import Markdown from 'react-markdown'

export default function ClaudeRecipe(props){
    return (
        <section>
            <h1>Cheff Claude Recommends </h1>
            <Markdown>{props.recipe ?? 'no recipe'}</Markdown>
        </section>
    )
}