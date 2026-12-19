const { Students, IdentityCard, Department } = require('../models');

const addDepartment = async (req, res) => {
    try {
        const { name } = req.body || {};
        if (!name) {
            return res.status(400).send('Department name is required');
        }
        const department = await Department.create({ name });
        res.status(201).json(department);
    } catch (error) {
        console.log(error);
        res.status(500).send('unable to create department.');
    }
};

const getDepartments = async (req, res) => {
    try {
        const departments = await Department.findAll({ include: Students });
        res.status(200).json(departments);
    } catch (error) {
        console.log(error);
        res.status(500).send('unable to fetch departments.');
    }
};

const addEntries = async (req, res) => {
    try {
        const { name, email, cardNo, departmentId } = req.body || {};
            const student = await Students.create({
                name,
                email,
                departmentId
            });

            let identityCard = null;
            if(cardNo) {
                identityCard = await IdentityCard.create({
                    cardNo,
                    StudentId: student.id
                });
            }

        res.status(201).json({
                message: `user with name: ${student.name} is created!`,
                student,
                identityCard
            });
        } catch (error) {
            console.log(error);
            res.status(500).send('unable to make an entry.');
        }
    };

        const getEntries = async (req, res) => {
            try {
                const students = await Students.findAll({
                    include: [IdentityCard, Department]
                });
                res.status(200).json(students);
            } catch (error) {
                console.log(error);
                res.status(500).send('unable to fetch entries.');
            }
        };

            const getEntry = async (req, res) => {
                try {
                    const { id } = req.params;
                    const student = await Students.findByPk(id, {
                        include: [IdentityCard, Department]
                    });

                            if (!student) {
                                return res.status(404).send('Student not found');
                            }

                    res.status(200).json(student);
                } catch (error) {
                    console.log(error);
                    res.status(500).send('unable to fetch the entry.');
                }
            };

            const updateEntry = async (req, res) => {
                try {
                    const { id } = req.params;
                    const { name, email, departmentId } = req.body || {};

                    const student = await Students.findByPk(id);
                    if (!student) {
                        return res.status(404).send('Student not found');
                    }

                    if (name !== undefined) student.name = name;
                    if (email !== undefined) student.email = email;
                    if (departmentId !== undefined) student.departmentId = departmentId;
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
                        const deletedCount = await Students.destroy({
                            where: { id: id }
                        });

                        if(deletedCount === 0) {
                            return res.status(404).send('Student not found');
                }

        res.status(200).send(`Student with id ${id} is deleted`);
            } catch (error) {
                console.log(error);
                res.status(500).send('unable to delete the entry.');
            }
        };

        module.exports = {
            addDepartment,
            getDepartments,
            addEntries,
            getEntries,
            getEntry,
            updateEntry,
            deleteEntry
        };
