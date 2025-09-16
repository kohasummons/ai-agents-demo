import "dotenv/config"
import { agent } from "./agents"
import { HumanMessage } from "@langchain/core/messages"

async function main(prompt: string) {
    const result = await agent.invoke({
        messages: [
            new HumanMessage(prompt)
        ]
    })


    console.log(result);
}

main("Convert 100 dollars to naira")