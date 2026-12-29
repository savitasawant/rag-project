import { Pinecone } from '@pinecone-database/pinecone';
import dotenv from 'dotenv';

dotenv.config();

const pc = new Pinecone({
    apiKey: process.env.PINECONE_API_KEY,
}); // reads PINECONE_API_KEY

await pc.indexes.create({
  name: preocess.env.PINECONE_INDEX,
  schema: {
    fields: {
      chunk_text: { type: 'string', fullTextSearch: { language: 'en' }, embed: {} },
    },
  },
  waitUntilReady: true,
  suppressConflicts: true,
});

const index = pc.index({ 
    name: process.env.PINECONE_INDEX, namespace: '__default__' 
});