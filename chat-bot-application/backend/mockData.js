
const { v4: uuidv4 } = require('uuid');
let sessions = [{ id: 'session-1', title: 'Project ideas' }, { id: 'session-2', title: 'Interview prep' }];
let histories = {
    'session-1': [
        { role: 'system', text: 'Session created about project ideas', time: Date.now() - 100000 },
        { role: 'user', text: 'Give me 3 web app ideas', time: Date.now() - 90000 },
        {
            role: 'assistant',
            text: 'Here are some ideas and a small metrics table.',
            structured: [
                { name: 'Task Tracker', users: 1200, rating: 4.5 },
                { name: 'Budget Buddy', users: 540, rating: 4.7 }
            ],
            time: Date.now() - 80000
        }
    ],
    'session-2': [{ role: 'system', text: 'Interview practice', time: Date.now() - 200000 }]
};
function newSession(title = 'New Chat') {
    const id = uuidv4();
    const short = `${title} - ${id.slice(0, 6)}`;
    sessions.unshift({ id, title: short });
    histories[id] = [{ role: 'system', text: `Session ${short} created`, time: Date.now() }];
    return { id, title: short };
}
function addMessage(id, msg) {
    if (!histories[id]) histories[id] = [];
    histories[id].push(msg);
}
module.exports = { sessions, histories, newSession, addMessage };

