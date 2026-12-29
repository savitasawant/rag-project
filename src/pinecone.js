import { Pinecone } from "@pinecone-database/pinecone";
import { PineconeEmbeddings, PineconeStore } from '@langchain/pinecone'
import dotenv from 'dotenv';
dotenv.config();


export const embeddings = new PineconeEmbeddings({
    model: "multilingual-e5-large",
});


const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
}); // reads PINECONE_API_KEY

export const pineconeIndex = pc.index(process.env.PINECONE_INDEX); // reads PINECONE_INDEX

export const namespace = "employee-leave-policy";

export const getVectorStore = () => {
     return PineconeStore.fromExistingIndex(embeddings, { pineconeIndex, namespace});
};


// const index = pc.index({ name: process.env.PINECONE_INDEX, namespace: '__default__' });



// await pc.indexes.create({
//   name: preocess.env.PINECONE_INDEX,
//   schema: {
//     fields: {
//       chunk_text: { type: 'string', fullTextSearch: { language: 'en' }, embed: {} },
//     },
//   },
//   waitUntilReady: true,
//   suppressConflicts: true,
// });

// const index = pc.index({ 
//     name: process.env.PINECONE_INDEX, namespace: '__default__' 
// });