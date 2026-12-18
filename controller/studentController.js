const db = require('../utils/db-connection');
const Student = require('../models/students');

const addEntries = async (req, res) => {
    try {
        const { email, name, age } = req.body || {};
        const student = await Student.create({
            email: email,
            name: name,
            age: age
        });
        res.status(201).send(`user with name: ${student.name} is created!`);
    } catch (error) {
        console.log(error);
        res.status(500).send('unable to make an entry.');
    }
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

const updateEntry = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, age } = req.body || {};

        const student = await Student.findByPk(id);
        if (!student) {
            return res.status(404).send('Student not found');
        }

        if (name !== undefined) student.name = name;
        if (email !== undefined) student.email = email;
        if (age !== undefined) student.age = age;
        await student.save();

        res.status(200).send('Student has been updated');
    } catch (error) {
        console.log(error);
        res.status(500).send('unable to update the entry.');
    }
};

const deleteEntry = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedCount = await Student.destroy({
            where: { id: id }
        });

        if (deletedCount === 0) {
            return res.status(404).send('Student not found');
        }

        res.status(200).send(`Student with id ${id} is deleted`);
    } catch (error) {
        console.log(error);
        res.status(500).send('unable to delete the entry.');
    }
};

module.exports = {
    addEntries,
    getEntries,
    getEntry,
    updateEntry,
    deleteEntry
};
