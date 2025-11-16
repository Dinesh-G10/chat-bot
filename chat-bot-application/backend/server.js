

const express = require('express');
const cors = require('cors');
const { sessions, histories, newSession, addMessage } = require('./mockData');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());


app.get('/api/sessions', (req, res) => {
    res.json(sessions);
});


app.get('/api/new-chat', (req, res) => {
    const session = newSession('Chat');
    res.json(session);
});

app.get('/api/session/:id', (req, res) => {
    const sessionId = req.params.id;
    const history = histories[sessionId] || [];
    res.json({ id: sessionId, history });
});


app.post('/api/chat/:id', (req, res) => {
    const sessionId = req.params.id;
    const { question } = req.body || {};

    if (!question || !String(question).trim()) {
        return res.status(400).json({ error: 'question is required in request body' });
    }


    addMessage(sessionId, { role: 'user', text: String(question) });


    const assistantMessage = {
        role: 'assistant',
        text: `Mock answer for: "${question}"`,
        structured: [
            { metric: 'Result A', value: Math.floor(Math.random() * 100) },
            { metric: 'Result B', value: Math.floor(Math.random() * 100) },
            { metric: 'Result C', value: Math.floor(Math.random() * 100) }
        ]
    };


    addMessage(sessionId, assistantMessage);


    res.json({ answer: assistantMessage });
});


app.use((req, res) => {
    res.status(404).json({ error: 'Not found' });
});


app.listen(PORT, () => {
    console.log(`Mock API server listening on http://localhost:${PORT}`)
});
