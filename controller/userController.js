const { Users, Bookings, Buses } = require('../models');

const addUser = async (req, res) => {
    try {
        const { name, email } = req.body || {};

        if (!name || !email) {
            return res.status(400).send('Name and email are required');
        }

        const user = await Users.create({ name, email });
        res.status(201).json({
            message: `User ${user.name} successfully added`,
            user
        });
    } catch (error) {
        console.log(error);
        res.status(500).send('Unable to add user');
    }
};

const getUsers = async (req, res) => {
    try {
        const users = await Users.findAll();
        res.status(200).json(users);
    } catch (error) {
        console.log(error);
        res.status(500).send('Unable to fetch users');
    }
};

const getUserBookings = async (req, res) => {
    try {
        const { id } = req.params;
        const bookings = await Bookings.findAll({
            where: { userId: id },
            attributes: ['id', 'seatNumber'],
            include: [
                {
                    model: Buses,
                    as: 'bus',
                    attributes: ['busNumber']
                }
            ]
        });
        res.status(200).json(bookings);
    } catch (error) {
        console.log(error);
        res.status(500).send('Unable to fetch user bookings');
    }
};

module.exports = {
    addUser,
    getUsers,
    getUserBookings
};
