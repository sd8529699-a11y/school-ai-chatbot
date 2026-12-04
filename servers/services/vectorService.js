
import chromaClient from "../config/chroma.js";
import { generateEmbedding } from "./embeddingService.js";

const COLLECTION_NAME = "school_knowledge";

// Custom embedding function using Ollama
const ollamaEmbeddingFunction = {
    generate: async (texts) => {
        return Promise.all(
            texts.map((text) => generateEmbedding(text))
        );
    }
};

// Get or create ChromaDB collection
async function getCollection() {
    const collection = await chromaClient.getOrCreateCollection({
        name: COLLECTION_NAME,
        embeddingFunction: ollamaEmbeddingFunction
    });

    return collection;
}

// Store text chunks and their embeddings
export async function storeChunks(chunks) {
    try {
        const ids = [];
        const embeddings = [];
        const metadatas = [];

        // Step 1: Generate embeddings for updated chunks
        for (let i = 0; i < chunks.length; i++) {
            const embedding = await generateEmbedding(chunks[i]);

            ids.push(`school_chunk_${Date.now()}_${i}`);
            embeddings.push(embedding);

            metadatas.push({
                source: "notes.txt",
                chunkIndex: i
            });
        }

        // Step 2: Delete old collection
        await chromaClient.deleteCollection({
            name: COLLECTION_NAME
        });

        // Step 3: Create fresh collection
        const collection = await getCollection();

        // Step 4: Store updated chunks
        await collection.add({
            ids,
            embeddings,
            documents: chunks,
            metadatas
        });

        return {
            totalStored: chunks.length
        };

    } catch (error) {
        console.error("Vector Storage Error:", error.message);
        throw error;
    }
}

// Search for similar chunks in ChromaDB
export async function searchSimilarChunks(question) {
    try {
        const collection = await getCollection();

        // Generate embedding for user question
        const queryEmbedding = await generateEmbedding(question);

        // Check stored documents
        const totalDocuments = await collection.count();

        if (totalDocuments === 0) {
            return [];
        }

        // Search for the 3 most similar chunks
        const results = await collection.query({
            queryEmbeddings: [queryEmbedding],
            nResults: Math.min(3, totalDocuments)
        });

        // Return matching documents with metadata
        return (results.documents?.[0] || []).map((document, index) => ({
            text: document,
            metadata: results.metadatas?.[0]?.[index] || {},
            distance: results.distances?.[0]?.[index] ?? null
        }));

    } catch (error) {
        console.error("Similarity Search Error:", error.message);
        throw error;
    }
}
