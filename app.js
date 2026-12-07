"use strict";
const express = require('express');
const session = require('express-session');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: process.env.SESSION_SECRET || 'local-development-only',
    resave: false,
    saveUninitialized: false
}));
app.use(express.static(path.join(__dirname, 'public')));

// Basic check before implementing the project routes.
app.get('/health', (req, res) => {
    res.json({ message: 'Health Bridge server is running.' });
});

app.use('/api/auth', require('./routes/auth'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/donor', require('./routes/donor'));
app.use('/api/hospital', require('./routes/hospital'));
app.use('/api/messages', require('./routes/messages'));
app.use('/api/visitor', require('./routes/visitor'));

if (require.main === module) {
    const port = process.env.PORT || 3000;
    app.listen(port, () => console.log('Server running on port ' + port));
}
module.exports = app;
