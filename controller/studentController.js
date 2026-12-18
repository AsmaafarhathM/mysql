const db = require('../utils/db-connection');

const addEntries = (req, res) => {
    const { email, name, age } = req.body || {};

    if (!name || !email || age === undefined) {
        return res.status(400).send('name, email, and age are required');
    }

    const insertQuery = 'INSERT INTO Students (email, name, age) VALUES (?, ?, ?)';

    db.execute(insertQuery, [email, name, age], (err, result) => {
        if (err) {
            console.log(err.message);
            return res.status(500).send(err.message);
        }
        console.log('Value has been inserted');
        res.status(201).json({
            message: `Student with name ${name} successfully added`,
            id: result.insertId
        });
    });
};

const getEntries = (req, res) => {
    const getAllQuery = 'SELECT * FROM Students';

    db.execute(getAllQuery, (err, results) => {
        if (err) {
            console.log(err.message);
            return res.status(500).send(err.message);
        }
        res.status(200).json(results);
    });
};

const getEntry = (req, res) => {
    const { id } = req.params;
    const getOneQuery = 'SELECT * FROM Students WHERE id = ?';

    db.execute(getOneQuery, [id], (err, results) => {
        if (err) {
            console.log(err.message);
            return res.status(500).send(err.message);
        }
        if (results.length === 0) {
            return res.status(404).send('Student not found');
        }
        res.status(200).json(results[0]);
    });
};

const updateEntry = (req, res) => {
    const { id } = req.params;
    const { name, email, age } = req.body || {};

    const updates = [];
    const values = [];

    if (name !== undefined) {
        updates.push('name = ?');
        values.push(name);
    }
    if (email !== undefined) {
        updates.push('email = ?');
        values.push(email);
    }
    if (age !== undefined) {
        updates.push('age = ?');
        values.push(age);
    }

    if (updates.length === 0) {
        return res.status(400).send('At least one field (name, email, or age) is required');
    }

    values.push(id);
    const updateQuery = `UPDATE Students SET ${updates.join(', ')} WHERE id = ?`;

    db.execute(updateQuery, values, (err, result) => {
        if (err) {
            console.log(err.message);
            return res.status(500).send(err.message);
        }

        if (result.affectedRows === 0) {
            return res.status(404).send('Student not found');
        }

        console.log(`Student with id ${id} has been updated`);
        res.status(200).send('Student has been updated');
    });
};

const deleteEntry = (req, res) => {
    const { id } = req.params;
    const deleteQuery = 'DELETE FROM Students WHERE id = ?';

    db.execute(deleteQuery, [id], (err, result) => {
        if (err) {
            console.log(err.message);
            return res.status(500).send(err.message);
        }

        if (result.affectedRows === 0) {
            return res.status(404).send('Student not found');
        }

        console.log(`Student with id ${id} has been deleted`);
        res.status(200).send(`Student with id ${id} is deleted`);
    });
};

module.exports = {
    addEntries,
    getEntries,
    getEntry,
    updateEntry,
    deleteEntry
};
