import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';
import Chat from './Chat';
import './Question.css';

const Question = ({ fileId, filename }) => {
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!question.trim()) return;

        setLoading(true);
        setError('');

        try {
            const formData = new FormData();
            formData.append('file_id', fileId);
            formData.append('question', question);

            const response = await axios.post(
                `${API_BASE_URL}/ask-question/`,
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                    },
                }
            );

            setAnswer(response.data.answer);
            setQuestion('');
        } catch (error) {
            console.error('Error asking question:', error);
            setError('Failed to get answer. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="question-container">
            <div className="file-info">
                <h3>Current File: {filename}</h3>
            </div>
            
            <form onSubmit={handleSubmit} className="question-form">
                <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask a question about your PDF..."
                    className="question-input"
                    disabled={loading}
                />
                <button 
                    type="submit" 
                    className="ask-button"
                    disabled={loading || !question.trim()}
                >
                    {loading ? 'Thinking...' : 'Ask'}
                </button>
            </form>

            {error && <p className="error-message">{error}</p>}
            
            {answer && (
                <div className="answer-container">
                    <h4>Answer:</h4>
                    <p className="answer-text">{answer}</p>
                </div>
            )}

            <Chat fileId={fileId} />
        </div>
    );
};

export default Question;