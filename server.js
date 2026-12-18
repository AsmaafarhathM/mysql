
const express = require('express');
const busRouters = require('./routes/busRoutes');
const userRouters = require('./routes/userRoutes');

const app = express();
app.use(express.json());

app.use('/buses', busRouters);
app.use('/users', userRouters);

app.get('/', (req, res) => {
    res.send('Hello world');
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
