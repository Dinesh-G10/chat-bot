import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import TableResponse from './TableResponse';
import ChatInput from './ChatInput';
import AnswerFeedback from './AnswerFeedback';

const API = process.env.REACT_APP_API || 'http://localhost:4000';

export default function ChatWindow() {
    const { id } = useParams();

    const [history, setHistory] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);

    // Load session history
    useEffect(() => {
        fetch(`${API}/api/session/${id}`)
            .then(res => res.json())
            .then(data => setHistory(data.history || []));
    }, [id]);

    // Send message
    async function send() {
        if (!input.trim()) return;

        setLoading(true);

        const response = await fetch(`${API}/api/chat/${id}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ question: input }),
        });

        const data = await response.json();

        setHistory(prev => [
            ...prev,
            { role: 'user', text: input },
            data.answer
        ]);

        setInput('');
        setLoading(false);
    }

    return (
        <div className="flex flex-col h-full">
            {/* Chat Messages */}
            <div className="flex-1 overflow-auto p-4 bg-gray-50 dark:bg-gray-900 rounded">
                {history.map((msg, index) => (
                    <div
                        key={index}
                        className={
                            `mb-4 p-3 rounded ` +
                            (msg.role === 'assistant'
                                ? 'bg-white dark:bg-gray-800'
                                : 'bg-blue-50 dark:bg-blue-900')
                        }
                    >
                        <div className="text-sm mb-2">{msg.text}</div>

                        {/* Render structured table (if present) */}
                        {msg.structured && <TableResponse data={msg.structured} />}

                        {/* Feedback buttons only for assistant messages */}
                        {msg.role === 'assistant' && <AnswerFeedback />}
                    </div>
                ))}
            </div>

            {/* Chat Input */}
            <ChatInput
                input={input}
                setInput={setInput}
                onSend={send}
                disabled={loading}
            />
        </div>
    );
}
