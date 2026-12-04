
import { searchSimilarChunks } from "../services/vectorService.js";
import { buildPrompt } from "../services/promptService.js";
import { generateAnswer } from "../config/ollama.js";

export async function chat(req, res) {
    try {
        const { question } = req.body;

        if (!question || !question.trim()) {
            return res.status(400).json({
                status: "error",
                message: "Question is required"
            });
        }

        // Step 1: Search relevant school information
        const results = await searchSimilarChunks(question);

        // Step 2: Prepare context
        const context = results
            .map((item) => item.text)
            .join("\n\n");

        // Step 3: Build prompt
        const prompt = buildPrompt(question, context);

        // Step 4: Generate answer using Llama
        const answer = await generateAnswer(prompt);

        res.json({
            status: "success",
            question,
            answer,
            sources: results
        });

    } catch (error) {
        console.error("Chat Error:", error.message);

        res.status(500).json({
            status: "error",
            message: "Failed to generate answer"
        });
    }
}
