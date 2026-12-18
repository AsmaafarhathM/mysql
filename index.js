
const express = require('express');
const db = require('./utils/db-connection');
const app = express();
const studentRouters = require('./routes/studentsRoutes');

const studentModel = require('./models/students')
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello world');
});

app.use('/students', studentRouters);

db.sync({ force: true }).then(() => {
    app.listen(3000, () => {
        console.log('server is running');
    });

}).catch((err) => {
    console.log(err);
})


