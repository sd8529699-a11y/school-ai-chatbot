
const OLLAMA_URL = "http://localhost:11434";

export async function generateEmbedding(text) {
    try {
        const response = await fetch(`${OLLAMA_URL}/api/embeddings`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "nomic-embed-text",
                prompt: text
            })
        });

        if (!response.ok) {
            throw new Error(`Ollama API Error: ${response.status}`);
        }

        const data = await response.json();

        return data.embedding;

    } catch (error) {
        console.error("Embedding Generation Error:", error.message);
        throw error;
    }
}
