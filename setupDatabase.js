"use strict";
const { initDatabase } = require('./database');
initDatabase().then(console.log).catch(error => { console.error(error.message); process.exitCode = 1; });
