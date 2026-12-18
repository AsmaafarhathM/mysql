const db = require('../utils/busDb');

const addUser = (req, res) => {
    const { name, email } = req.body || {};

    if (!name || !email) {
        return res.status(400).send('Name and email are required');
    }

    const insertQuery = 'INSERT INTO Users (name, email) VALUES (?, ?)';

    db.execute(insertQuery, [name, email], (err, result) => {
        if (err) {
            console.log(err.message);
            return res.status(500).send(err.message);
        }
        res.status(201).json({
            message: `User ${name} successfully added`,
            id: result.insertId
        });
    });
};

const getUsers = (req, res) => {
    const getQuery = 'SELECT * FROM Users';

    db.execute(getQuery, (err, results) => {
        if (err) {
            console.log(err.message);
            return res.status(500).send(err.message);
        }
        res.status(200).json(results);
    });
};

module.exports = {
    addUser,
    getUsers
};