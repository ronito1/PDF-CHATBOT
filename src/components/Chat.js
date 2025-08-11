import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';
import './Chat.css';

const Chat = ({ fileId }) => {
    const [question, setQuestion] = useState('');
    const [chatHistory, setChatHistory] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const handleAskQuestion = async () => {
        if (!question.trim()) {
            alert("Please enter a question!");
            return;
        }

        setIsLoading(true);

        try {
            const formData = new FormData();
            formData.append("file_id", fileId);
            formData.append("question", question.trim());

            const response = await axios.post(`${API_BASE_URL}/ask-question/`, formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            // Update chat history with the new question and answer
            const { answer } = response.data;
            setChatHistory((prevChat) => [
                ...prevChat,
                { type: 'question', text: question, avatar: '/user.png' },
                { type: 'answer', text: answer, avatar: '/ai.png' }
            ]);

            setQuestion(''); // Clear the input
        } catch (error) {
            console.error("Error fetching answer:", error);
            alert("Failed to get an answer. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="chat-container">
            {/* Chat History */}
            <div className="chat-history">
                {chatHistory.map((message, index) => (
                    <div
                        key={index}
                        className={`message-wrapper ${message.type === 'question' ? 'user-message' : 'ai-message'}`}
                    >
                        <img
                            src={message.avatar}
                            alt={`${message.type} avatar`}
                            className="avatar"
                        />
                        <div className="message-bubble">
                            {message.text}
                        </div>
                    </div>
                ))}
            </div>

            {/* Input Area */}
            <div className="input-container">
                <input
                    type="text"
                    placeholder="Ask a question..."
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    disabled={isLoading}
                    className="text-input"
                />
                <button
                    onClick={handleAskQuestion}
                    disabled={isLoading}
                    className="send-button"
                >
                    {isLoading ? 'Thinking...' : 'Send'}
                </button>
            </div>
        </div>
    );
};

export default Chat;
