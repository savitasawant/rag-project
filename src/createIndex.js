import dotenv from "dotenv";
dotenv.config();
import { Pinecone } from "@pinecone-database/pinecone";


const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
}); // reads PINECONE_API_KEY

await pc.createIndex({
    name: process.env.PINECONE_INDEX,
    dimension: 1024,
    metric: "cosine",
    spec: {serverless: { cloud: "aws", region: "us-east-1" }},
    waitUntilReady: true
});

console.log(`Pinecone index ${process.env.PINECONE_INDEX} created successfully!`);