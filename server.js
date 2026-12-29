import getLllmResponse from "./src/llm.js";


let prompt = "how many unused leaves can an employee take in a year?";

let response = await getLllmResponse(prompt);
console.log("AI Response: ", response);
