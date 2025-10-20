const express = require('express');
const app = express();
const loggerMiddleware = require('./loggerMiddleware');
const authMiddleware = require('./authMiddleware');
app.use(express.json());
app.use(loggerMiddleware);

app.get('/', (req, res) => {
    res.send("Welcome to Custom Logging and Auth Middleware Sessions");
})

app.get('/dashboard', authMiddleware, (req, res) => {
    res.send("Welcome to Dashboard API")
})

app.listen(5000, () => {
    console.log('Server Started Running on PORT 5000');
})