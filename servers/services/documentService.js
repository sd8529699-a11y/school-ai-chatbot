
export function splitTextIntoChunks(text, chunkSize = 500, overlap = 50) {
    const words = text.split(/\s+/);
    const chunks = [];

    for (let i = 0; i < words.length; i += chunkSize - overlap) {
        const chunk = words.slice(i, i + chunkSize).join(" ");

        if (chunk.trim()) {
            chunks.push(chunk);
        }
    }

    return chunks;
}

import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function readKnowledgeFile() {
    const filePath = path.resolve(
        __dirname,
        "../../knowledge/notes.txt"
    );

    const text = await fs.readFile(filePath, "utf-8");

    return text;
}
