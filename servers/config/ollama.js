
const OLLAMA_URL = "http://localhost:11434";

export async function generateAnswer(prompt) {
    try {
        const response = await fetch(`${OLLAMA_URL}/api/generate`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "llama3.2:3b",
                prompt: prompt,
                stream: false
            })
        });

        if (!response.ok) {
            throw new Error(`Ollama API Error: ${response.status}`);
        }

        const data = await response.json();

        return data.response;

    } catch (error) {
        console.error("LLM Generation Error:", error.message);
        throw error;
    }
}
