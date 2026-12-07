"use strict";
const test = require('node:test');
const assert = require('node:assert/strict');
const app = require('../app');

test('health endpoint responds', async () => {
    const server = app.listen(0, '127.0.0.1');
    try {
        if (!server.listening) {
            await new Promise(resolve => server.once('listening', resolve));
        }
        const response = await fetch('http://127.0.0.1:' + server.address().port + '/health');
        assert.equal(response.status, 200);
        assert.equal((await response.json()).message, 'Health Bridge server is running.');
    } finally {
        await new Promise(resolve => server.close(resolve));
    }
});
