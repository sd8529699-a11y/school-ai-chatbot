
import express from "express";

import {
    testChunking,
    testEmbedding,
    storeDocument,
    searchDocuments
} from "../controllers/documentController.js";

const router = express.Router();

router.get("/test-chunking", testChunking);

router.get("/test-embedding", testEmbedding);

// Store document embeddings in ChromaDB
router.post("/store-document", storeDocument);

// Search similar documents in ChromaDB
router.post("/search", searchDocuments);

export default router;
