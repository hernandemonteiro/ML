import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config({
    quiet: true,
});

const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const response = await client.responses.create({
    model: "gpt-3.5-turbo",
    input: "crie uma história de ficção científica sobre um robô que aprende a amar",
});

console.log(response.output_text);
