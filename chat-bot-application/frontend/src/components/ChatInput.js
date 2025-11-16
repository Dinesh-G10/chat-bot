import React from 'react';

export default function ChatInput({ input, setInput, onSend, disabled }) {
    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            onSend();
        }
    };

    return (
        <div className="mt-2 flex gap-2">
            <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 p-2 border rounded"
            />
            <button
                disabled={disabled}
                onClick={onSend}
                className="px-4 py-2 bg-green-600 text-white rounded disabled:opacity-50"
            >
                Send
            </button>
        </div>
    );
}
