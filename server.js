const express = require('express');
const sequelize = require('./utils/db-connection');
const busRouters = require('./routes/busRoutes');
const userRouters = require('./routes/userRoutes');

require('./models/users');
require('./models/buses');
require('./models/bookings');
require('./models/payments');

const app = express();
app.use(express.json());

app.use('/buses', busRouters);
app.use('/users', userRouters);

app.get('/', (req, res) => {
    res.send('Hello world');
});

sequelize.sync().then(() => {
    app.listen(3000, () => {
        console.log('Server is running on port 3000');
    });
}).catch((err) => {
    console.log(err);
});
