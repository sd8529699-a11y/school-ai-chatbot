
import {
    storeChunks,
    searchSimilarChunks
} from "../services/vectorService.js";

import {
    readKnowledgeFile,
    splitTextIntoChunks
} from "../services/documentService.js";

import { generateEmbedding } from "../services/embeddingService.js";


// Test 1: Document Reading + Text Chunking
export async function testChunking(req, res) {
    try {
        const text = await readKnowledgeFile();
        const chunks = splitTextIntoChunks(text);

        res.json({
            status: "success",
            totalChunks: chunks.length,
            chunks
        });

    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message
        });
    }
}


// Test 2: Embedding Generation
export async function testEmbedding(req, res) {
    try {
        const text = "Our school provides quality education to students.";
        const embedding = await generateEmbedding(text);

        res.json({
            status: "success",
            message: "Embedding generated successfully",
            dimensions: embedding.length,
            preview: embedding.slice(0, 5)
        });

    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message
        });
    }
}


// Test 3: Store Document in ChromaDB
export async function storeDocument(req, res) {
    try {
        const text = await readKnowledgeFile();
        const chunks = splitTextIntoChunks(text);

        const result = await storeChunks(chunks);

        res.json({
            status: "success",
            message: "Document stored successfully",
            totalChunks: result.totalStored
        });

    } catch (error) {
        console.error("Document Storage Error:", error.message);

        res.status(500).json({
            status: "error",
            message: error.message
        });
    }
}


// Function for the similarity search
export async function searchDocuments(req, res) {
    try {
        const { question } = req.body;

        if (!question || !question.trim()) {
            return res.status(400).json({
                status: "error",
                message: "Question is required"
            });
        }

        const results = await searchSimilarChunks(question);

        res.json({
            status: "success",
            question,
            totalResults: results.length,
            results
        });

    } catch (error) {
        console.error("Document Search Error:", error.message);

        res.status(500).json({
            status: "error",
            message: error.message
        });
    }
}
