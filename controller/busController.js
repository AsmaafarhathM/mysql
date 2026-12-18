const { Op } = require('sequelize');
const Buses = require('../models/buses');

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

module.exports = {
    addBus,
    getAvailableBuses
};