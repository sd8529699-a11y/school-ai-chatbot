
const API_URL = "http://localhost:5000/api/chat";

export async function sendMessage(question) {
    try {
        const response = await fetch(API_URL, {// sending the client querry to the server
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ question })
        });

        if (!response.ok) {
            throw new Error("Failed to get response from server");
        }

        const data = await response.json();

        return data;

    } catch (error) {
        console.error("Chat API Error:", error.message);
        throw error;
    }
}
