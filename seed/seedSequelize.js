const { Op } = require('sequelize');
const sequelize = require('../utils/db-connection');
const Users = require('../models/users');
const Buses = require('../models/buses');
require('../models/bookings');
require('../models/payments');

async function seedAndQuery() {
    try {
        await sequelize.sync();

        // Add 3 users using create()
        await Users.create({ name: 'Alice Johnson', email: 'alice@example.com' });
        await Users.create({ name: 'Bob Smith', email: 'bob@example.com' });
        await Users.create({ name: 'Charlie Brown', email: 'charlie@example.com' });
        console.log('Inserted 3 users.');

        // Add 2 buses using create()
        await Buses.create({ busNumber: 'BUS-201', totalSeats: 40, availableSeats: 25 });
        await Buses.create({ busNumber: 'BUS-202', totalSeats: 30, availableSeats: 8 });
        console.log('Inserted 2 buses.');

        // Fetch all users using findAll()
        const allUsers = await Users.findAll();
        console.log('All users:', allUsers.map((u) => u.toJSON()));

        // Fetch buses with availableSeats > 10 using findAll() with where
        const availableBuses = await Buses.findAll({
            where: {
                availableSeats: { [Op.gt]: 10 }
            }
        });
        console.log('Buses with > 10 available seats:', availableBuses.map((b) => b.toJSON()));
    } catch (error) {
        console.log(error);
    } finally {
        await sequelize.close();
    }
}

seedAndQuery();
