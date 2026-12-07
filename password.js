"use strict";
const crypto = require('node:crypto');

function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');
    return 'scrypt:' + salt + ':' + crypto.scryptSync(password, salt, 64).toString('hex');
}
function checkPassword(password, stored) {
    // The sample records from the course originally use plain text.
    if (!stored.startsWith('scrypt:')) return password === stored;
    const parts = stored.split(':');
    const hash = Buffer.from(parts[2], 'hex');
    const actual = crypto.scryptSync(password, parts[1], 64);
    return hash.length === actual.length && crypto.timingSafeEqual(hash, actual);
}
function publicUser(user) {
    const data = { ...user };
    delete data.password;
    delete data.confirm_password;
    return data;
}
module.exports = { hashPassword, checkPassword, publicUser };
