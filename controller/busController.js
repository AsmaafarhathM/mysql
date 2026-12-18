const db = require('../utils/busDb');

const addBus = (req, res) => {
    const { busNumber, totalSeats, availableSeats } = req.body || {};

    if (!busNumber || totalSeats === undefined || availableSeats === undefined) {
        return res.status(400).send('busNumber, totalSeats, and availableSeats are required');
    }

    const insertQuery = 'INSERT INTO Buses (busNumber, totalSeats, availableSeats) VALUES (?, ?, ?)';

    db.execute(insertQuery, [busNumber, totalSeats, availableSeats], (err, result) => {
        if (err) {
            console.log(err.message);
            return res.status(500).send(err.message);
        }
        res.status(201).json({
            message: `Bus ${busNumber} successfully added`,
            id: result.insertId
        });
    });
};

const getAvailableBuses = (req, res) => {
    const seats = Number(req.params.seats);

    if (Number.isNaN(seats)) {
        return res.status(400).send('Seats must be a valid number');
    }

    const getQuery = 'SELECT * FROM Buses WHERE availableSeats > ?';

    db.execute(getQuery, [seats], (err, results) => {
        if (err) {
            console.log(err.message);
            return res.status(500).send(err.message);
        }
        res.status(200).json(results);
    });
};

module.exports = {
    addBus,
    getAvailableBuses
};