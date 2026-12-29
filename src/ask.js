import getLllmResponse from "./llm.js";
import { getVectorStore } from "./pinecone.js";

let question = "how many Annual Leave can 4-Line Company employee take?";

let vectorStore = await getVectorStore();

const results = await vectorStore.similaritySearch(question, 3);

const context = results.map((docs) => docs.pageContent).join("\n");

const prompt = `Answer the question based on the context below. If the question cannot be answered using the information provided, say "I don't know." 
context: ${context}
Question: ${question}`;

const response = await getLllmResponse(prompt);
console.log("AI Response: ", response);