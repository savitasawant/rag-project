import getLllmResponse from "./src/llm.js";


let prompt = "What is the capital of France?";

let response = await getLllmResponse(prompt);
console.log("AI Response: ", response);
