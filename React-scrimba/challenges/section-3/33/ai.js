import Anthropic from "@anthropic-ai/sdk"
import {HfInference} from '@huggingface/inference'

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has and suggests a recipe they could make with some or all of those ingredients. You don't need to use every ingredient they mention in your recipe. The recipe can include additional ingredients they didn't mention, but try not to include too many extra ingredients. Format your response in markdown to make it easier to render to a web page
`

// 🚨👉 ALERT: Read message below! You've been warned! 👈🚨
// If you're following along on your local machine instead of
// here on Scrimba, make sure you don't commit your API keys
// to any repositories and don't deploy your project anywhere
// live online. Otherwise, anyone could inspect your source
// and find your API keys/tokens. If you want to deploy
// this project, you'll need to create a backend of some kind,
// either your own or using some serverless architecture where
// your API calls can be made. Doing so will keep your
// API keys private.

const anthropic = new Anthropic({
    // Make sure you set an environment variable in Scrimba
    // for ANTHROPIC_API_KEY
    apiKey: import.meta.env.VITE_ANTHROPIC_KEY,

    dangerouslyAllowBrowser: true,
})

export async function getRecipeFromChefClaude(ingredientsArr) {
    const ingredientsString = ingredientsArr.join(", ")

    try {
        const msg = await anthropic.messages.create({
            model: "claude-3-haiku-20240307",
            max_tokens: 1024,
            system: SYSTEM_PROMPT,
            messages: [
                {role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`},
            ],
        });
        return msg.content[0].text
    } catch (err) {
        console.error(err.message)
    }
}

// Make sure you set an environment variable in Scrimba
// for HF_ACCESS_TOKEN
const hf = new HfInference(import.meta.env.VITE_HUGGING_KEY)

export async function getRecipeFromMistral(ingredientsArr) {
    const ingredientsString = ingredientsArr.join(", ")
    try {
        const response = await hf.chatCompletion({
            model: "mistralai/Mixtral-8x7B-Instruct-v0.1",
            messages: [
                {role: "system", content: SYSTEM_PROMPT},
                {role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`},
            ],
            max_tokens: 1024,
        })
        return response.choices[0].message.content
    } catch (err) {
        console.error(err.message)
    }
}

// Needs VITE_OPEN_ROUTER_KEY in .env (free key from openrouter.ai/keys)
export async function getRecipeFromOpenRouter(ingredientsArr) {
    const ingredientsString = ingredientsArr.join(", ")
    try {
        const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${import.meta.env.VITE_OPEN_ROUTER_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "openrouter/free",
                messages: [
                    {role: "system", content: SYSTEM_PROMPT},
                    {role: "user", content: `I have ${ingredientsString}. Please give me a recipe you'd recommend I make!`},
                ],
                max_tokens: 4096, // reasoning models spend part of this before answering
            }),
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error?.message ?? res.statusText)
        return data.choices[0].message.content ?? "No recipe returned, try again."
    } catch (err) {
        console.error(err.message)
    }
}
