const { Op } = require('sequelize');
const sequelize = require('../utils/db-connection');
const { Users, Buses, Bookings } = require('../models');

async function seedAndQuery() {
    try {
        await sequelize.sync({ alter: true });

        // Add 3 users using create()
        const user1 = await Users.create({ name: 'Alice Johnson', email: 'alice@example.com' });
        const user2 = await Users.create({ name: 'Bob Smith', email: 'bob@example.com' });
        await Users.create({ name: 'Charlie Brown', email: 'charlie@example.com' });
        console.log('Inserted 3 users.');

        // Add 2 buses using create()
        const bus1 = await Buses.create({ busNumber: 'BUS-201', totalSeats: 40, availableSeats: 25 });
        const bus2 = await Buses.create({ busNumber: 'BUS-202', totalSeats: 30, availableSeats: 8 });
        console.log('Inserted 2 buses.');

        // Add sample bookings with userId and busId
        await Bookings.create({ userId: user1.id, busId: bus1.id, seatNumber: 10 });
        await Bookings.create({ userId: user1.id, busId: bus2.id, seatNumber: 5 });
        await Bookings.create({ userId: user2.id, busId: bus1.id, seatNumber: 12 });
        console.log('Inserted 3 sample bookings.');

        // Fetch bookings for user1 with bus details
        const userBookings = await Bookings.findAll({
            where: { userId: user1.id },
            attributes: ['id', 'seatNumber'],
            include: [{ model: Buses, as: 'bus', attributes: ['busNumber'] }]
        });
        console.log('User 1 bookings:', JSON.stringify(userBookings, null, 2));

        // Fetch buses with availableSeats > 10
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
