
import { useState, useRef, useEffect } from "react";
import { sendMessage } from "../service/chatApi.js";

function Chat() {
    const [messages, setMessages] = useState([]);
    const [question, setQuestion] = useState("");
    const [loading, setLoading] = useState(false);

    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages, loading]);

    async function handleSend(text = question) {
        if (!text.trim() || loading) return;

        const userQuestion = text.trim();

        setMessages((prev) => [
            ...prev,
            { role: "user", text: userQuestion }
        ]);

        setQuestion("");
        setLoading(true);

        try {
            const data = await sendMessage(userQuestion);

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    text: data.answer || "No answer received from AI."
                }
            ]);
        } catch (error) {
            console.error("Chat Error:", error);

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    text: "Unable to connect to AI server. Please try again."
                }
            ]);
        } finally {
            setLoading(false);
        }
    }

    const suggestions = [
        "What facilities does our school provide?",
        "Tell me about our school",
        "Who is the principal?"
    ];

    return (
        <div className="chat-app">

            {/* Header */}
            <header className="top-header">
                <div className="brand">
                    <div className="brand-logo">AI</div>
                    <div>
                        <h2>School Assistant</h2>
                        <span>Your smart learning companion</span>
                    </div>
                </div>

                <div className="header-status">
                    <span className="status-dot"></span>
                    AI Assistant
                </div>
            </header>

            {/* Main Chat */}
            <main className="chat-main">

                <div className="chat-container">

                    {messages.length === 0 ? (
                        <section className="welcome-screen">

                            <div className="welcome-icon">✦</div>

                            <span className="welcome-tag">
                                YOUR SCHOOL AI ASSISTANT
                            </span>

                            <h1>
                                Hello! How can I
                                <span> help you today?</span>
                            </h1>

                            <p className="welcome-description">
                                Ask me anything about your school.
                                I'll help you find the information you need.
                            </p>

                            <div className="suggestion-section">
                                <h3>Try asking</h3>

                                <div className="suggestion-list">
                                    {suggestions.map((item, index) => (
                                        <button
                                            className="suggestion-card"
                                            key={index}
                                            onClick={() => handleSend(item)}
                                        >
                                            <span>✦</span>
                                            {item}
                                            <span className="suggestion-arrow">
                                                →
                                            </span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                        </section>
                    ) : (
                        <section className="messages-area">
                            {messages.map((message, index) => (
                                <div
                                    key={index}
                                    className={`message-row ${message.role}`}
                                >
                                    {message.role === "assistant" && (
                                        <div className="message-avatar">
                                            AI
                                        </div>
                                    )}

                                    <div className="message-content">
                                        <span className="message-name">
                                            {message.role === "user"
                                                ? " "
                                                : "School Assistant"}
                                        </span>

                                        <div className="message-bubble">
                                            {message.text}
                                        </div>
                                    </div>

                                    {message.role === "user" && (
                                        <div className="user-avatar">
                                            You
                                        </div>
                                    )}
                                </div>
                            ))}

                            {loading && (
                                <div className="message-row assistant">
                                    <div className="message-avatar">AI</div>

                                    <div className="message-content">
                                        <span className="message-name">
                                            School Assistant
                                        </span>

                                        <div className="message-bubble typing">
                                            <span></span>
                                            <span></span>
                                            <span></span>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div ref={bottomRef}></div>
                        </section>
                    )}

                </div>

            </main>

            {/* Input Area */}
            <footer className="chat-footer">
                <div className="input-container">

                    <textarea
                        value={question}
                        onChange={(e) => setQuestion(e.target.value)}
                        onKeyDown={(e) => {
                            if (
                                e.key === "Enter" &&
                                !e.shiftKey
                            ) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        placeholder="Ask your school related question..."
                        rows="1"
                        disabled={loading}
                    />

                    <button
                        className="send-button"
                        onClick={() => handleSend()}
                        disabled={loading || !question.trim()}
                        aria-label="Send message"
                    >
                        ➤
                    </button>

                </div>

                <p className="footer-note">
                    AI can make mistakes. Please verify important information.
                </p>
            </footer>

        </div>
    );
}

export default Chat;
