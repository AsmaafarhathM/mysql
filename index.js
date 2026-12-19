const express = require('express');
const db = require('./utils/db-connection');
const app = express();
const studentRouters = require('./routes/studentsRoutes');
const courseRouters = require('./routes/courseRoutes');

// Load all models and their associations
require('./models');

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello world');
});

app.use('/students', studentRouters);
app.use('/courses', courseRouters);

db.sync().then(() => {
    app.listen(3000, () => {
        console.log('server is running');
    });
}).catch((err) => {
    console.log(err);
});
