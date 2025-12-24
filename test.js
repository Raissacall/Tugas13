const jwt = require('jsonwebtoken');
const secretKey = 'rahasia';

const user = {
    id: 1,
    username: 'Raissa Callista'
};

const token = jwt.sign(user, secretKey, { expiresIn: '30s' });
console.log('Token:', token);