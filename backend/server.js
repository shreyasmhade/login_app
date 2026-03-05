const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();

// middleware
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 5000;

// i added rate limiting so people cant spam login
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
});

// hardcoded users for now, will use database later
const users = [
    { username: 'admin', password: 'admin' },
    { username: 'user1', password: 'password123' }
];

app.post('/login', loginLimiter, (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    // check if username and password is provided
    if (!username || !password) {
        return res.status(400).json({ message: 'Please enter username and password' });
    }

    // find user
    let foundUser = null;
    for (let i = 0; i < users.length; i++) {
        if (users[i].username === username) {
            foundUser = users[i];
            break;
        }
    }

    if (foundUser && foundUser.password === password) {
        res.status(200).json({ message: 'Login successful' });
    } else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
});

app.listen(PORT, () => {
    console.log('Server is running on port ' + PORT);
});