import React from "react";

export default function AnswerFeedback({ onLike, onDislike }) {
    return (
        <div className="mt-2 flex gap-2">
            <button
                onClick={onLike}
                className="px-2 py-1 border rounded hover:bg-gray-100 dark:hover:bg-gray-700"
            >
                Like
            </button>

            <button
                onClick={onDislike}
                className="px-2 py-1 border rounded hover:bg-gray-100 dark:hover:bg-gray-700"
            >
                Dislike
            </button>
        </div>
    );
}
