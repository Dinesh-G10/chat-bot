import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import ThemeToggle from './components/ThemeToggle';
export default function App() {
    return (
        <BrowserRouter>
            <div className='h-screen flex bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100'>
                <Sidebar />
                <main className='flex-1 p-4'>
                    <div className='flex justify-end mb-2'>
                        <ThemeToggle />
                    </div>
                    <Routes>
                        <Route path='/' element={<div>Select or start a chat</div>} />
                        <Route path='/chat/:sessionId' element={<ChatWindow />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    )
}