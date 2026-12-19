const { Users, Buses, Bookings } = require('../models');

const addBooking = async (req, res) => {
    try {
        const { userId, busId, seatNumber } = req.body || {};

        if (!userId || !busId || seatNumber === undefined) {
            return res.status(400).send('userId, busId, and seatNumber are required');
        }

        const user = await Users.findByPk(userId);
        if (!user) {
            return res.status(404).send('User not found');
        }

        const bus = await Buses.findByPk(busId);
        if (!bus) {
            return res.status(404).send('Bus not found');
        }

        const booking = await Bookings.create({ userId, busId, seatNumber });
        res.status(201).json({
            message: 'Booking created successfully',
            booking
        });
    } catch (error) {
        console.log(error);
        res.status(500).send('Unable to create booking');
    }
};

module.exports = {
    addBooking
};
