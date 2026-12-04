
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import documentRoutes from "./routes/documentRoutes.js";
import chromaClient from "./config/chroma.js";
import chatRoutes from "./routes/chatRoutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Home test route
app.get("/", (req, res) => {
    res.send("AI Chat Bot Backend is Running!");
});

// ChromaDB connection test
app.get("/api/health/chroma", async (req, res) => {
    try {
        const heartbeat = await chromaClient.heartbeat();

        res.json({
            status: "connected",
            message: "ChromaDB connection successful",
            heartbeat
        });

    } catch (error) {
        res.status(503).json({
            status: "disconnected",
            message: error.message
        });
    }
});

// Create or get collection
app.get("/api/collection/create", async (req, res) => {
    try {
        const collection = await chromaClient.getOrCreateCollection({
            name: "school_knowledge"
        });

        res.json({
            status: "success",
            message: "Collection created successfully",
            collection: collection.name
        });

    } catch (error) {
        res.status(500).json({
            status: "error",
            message: error.message
        });
    }
});

// Document routes
app.use("/api/documents", documentRoutes);

// serach routes
app.use("/api/chat", chatRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
