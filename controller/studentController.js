const db = require('../utils/db-connection');

const addEntries = (req, res) => {
    const { email, name } = req.body;
    const inserQuery = `INSERT INTO students (email, name) VALUES (?,?);`;

    db.execute(inserQuery, [email, name], (err) => {
        if (err) {
            console.log(err.message);
            res.status(500).send(err.message);
            connnection.end();
            return;
        }
        console.log('Value has been inserted')
        res.status(200).send(`student with name ${name} successfully added`);
    })
}

const updateEntry = (req, res) => {
    const { id } = req.params;
    const { name } = req.body || {};

    if (!name) {
        return res.status(400).send('Name is required');
    }

    const updateQuery = `UPDATE students set name = ? WHERE id = ?`;

    db.execute(updateQuery, [name, id], (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).send(err.message);
        }

        if (result.affectedRows === 0) {
            return res.status(404).send('Students not found');
        }

        res.status(200).send('user has been updated');
    });
};

const deleteEntry = (req, res) => {
    const { id } = req.params;
    const deleteQuery = `DELETE FROM students WHERE id = ?`;

    db.execute(deleteQuery, [id], (err, result) => {
        if (err) {
            console.log(err.message);
            res.status(500).send(err.message);
        }
        if (result.affectedRows === 0) {
            res.status(404).send('student not found');
            return;
        }
        res.status(200).send(`user with ${id} is deleted`);
    })
}
module.exports = {
    addEntries,
    updateEntry,
    deleteEntry
}