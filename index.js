
const express = require('express');
const db = require('./utils/db-connection');
const app = express();
const studentRouters = require('./routes/studentsRoutes');

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello world');
});

app.use('/students', studentRouters);

app.listen(3000, () => {
    console.log('server is running');
});
