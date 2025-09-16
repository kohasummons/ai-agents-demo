import { tool } from "@langchain/core/tools";
import { z } from "zod";

export const convertDollarToNaira = tool(
    async (
        { amount }:
        { amount: number }
    ) => {
        console.log("Converting currency...");
        const exchangeRate = 1500;
        const convertedAmount = amount * exchangeRate;

        return {
            amount,
            convertedAmount,
            exchangeRate
        }
}, {
    name: "convertDollarToNaira",
    description: "Convert a currency tco another currency",
    schema: z.object({
        amount: z.number().describe("The amount to convert"),
        convertedAmount: z.number().describe("The converted amount"),
        exchangeRate: z.number().describe("The exchange rate")
    })
})