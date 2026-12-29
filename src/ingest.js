import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";

import {RecursiveCharacterTextSplitter} from '@langchain/textsplitters'

import {PineconeStore} from '@langchain/pinecone';

import { embeddings, pineconeIndex, namespace } from "./pinecone.js";


// 1. Load PDF
const loader = new PDFLoader("data/company-policy.pdf");

const docs = await loader.load();
console.log("Loaded documents: ", docs);

// 2. chunks the document into smaller pieces
const textSplitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 100,
}); 

const splitDocs = await textSplitter.splitDocuments(docs);
console.log("Split documents: ", splitDocs);

// 3. embedding and Store the chunks in Pinecone

await PineconeStore.fromDocuments(
    splitDocs, embeddings, 
    { pineconeIndex,namespace});

console.log("Documents embedded and stored in Pinecone successfully!");