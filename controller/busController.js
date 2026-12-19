const { Op } = require('sequelize');
const { Buses, Bookings, Users } = require('../models');

const addBus = async (req, res) => {
    try {
        const { busNumber, totalSeats, availableSeats } = req.body || {};

        if (!busNumber || totalSeats === undefined || availableSeats === undefined) {
            return res.status(400).send('busNumber, totalSeats, and availableSeats are required');
        }

        const bus = await Buses.create({ busNumber, totalSeats, availableSeats });
        res.status(201).json({
            message: `Bus ${bus.busNumber} successfully added`,
            bus
        });
    } catch (error) {
        console.log(error);
        res.status(500).send('Unable to add bus');
    }
};

const getAvailableBuses = async (req, res) => {
    try {
        const seats = Number(req.params.seats);

        if (Number.isNaN(seats)) {
            return res.status(400).send('Seats must be a valid number');
        }

        const buses = await Buses.findAll({
            where: {
                availableSeats: { [Op.gt]: seats }
            }
        });
        res.status(200).json(buses);
    } catch (error) {
        console.log(error);
        res.status(500).send('Unable to fetch buses');
    }
};

const getBusBookings = async (req, res) => {
    try {
        const { id } = req.params;
        const bookings = await Bookings.findAll({
            where: { busId: id },
            attributes: ['id', 'seatNumber'],
            include: [
                {
                    model: Users,
                    as: 'user',
                    attributes: ['name', 'email']
                }
            ]
        });
        res.status(200).json(bookings);
    } catch (error) {
        console.log(error);
        res.status(500).send('Unable to fetch bus bookings');
    }
};

module.exports = {
    addBus,
    getAvailableBuses,
    getBusBookings
};
