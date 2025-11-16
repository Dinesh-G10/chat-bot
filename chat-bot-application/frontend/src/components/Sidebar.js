import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const API = process.env.REACT_APP_API || 'http://localhost:4000';

export default function Sidebar() {
    const [sessions, setSessions] = useState([]);
    const navigate = useNavigate();
    const location = useLocation();

    // Load all sessions on mount
    useEffect(() => {
        fetch(`${API}/api/sessions`)
            .then(res => res.json())
            .then(setSessions)
            .catch(() => setSessions([]));
    }, []);

    // Create new chat session
    async function newChat() {
        const res = await fetch(`${API}/api/new-chat`);
        const data = await res.json();
        navigate(`/chat/${data.id}`);
    }

    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between"
        }}>
            <aside className="w-72 border-r p-4 bg-white dark:bg-gray-800">
                {/* Header */}
                <div className="mb-4 flex justify-between items-center">
                    <h2 className="text-lg font-semibold">Sessions</h2>

                    <button
                        onClick={newChat}
                        className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                    >
                        New Chat
                    </button>
                </div>

                {/* Session Links */}
                <ul>
                    {sessions.map((session) => {
                        const active = location.pathname === `/chat/${session.id}`;

                        return (
                            <li key={session.id}>
                                <Link
                                    to={`/chat/${session.id}`}
                                    className={
                                        `block p-2 rounded ${active
                                            ? 'bg-gray-200 dark:bg-gray-700'
                                            : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                                        }`
                                    }
                                >
                                    {session.title}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </aside>
            <div style={{ fontFamily: "Roboto", color: '#000000', padding: '10px' }}>
                <img style={{ borderRadius: "50px", width: '50px', height: '50px' }} src='https://lh3.googleusercontent.com/a/AEdFTp7EuxO0lcrD563-yvQv52DuRgbSTcwxX-I5lk06=s96-c' />
                <h1>G Dinesh</h1>
                <p>userName: gdinesh4932</p>
            </div>
        </div>
    );
}
