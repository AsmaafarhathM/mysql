const { Students, Courses } = require('../models');

const addCourse = async (req, res) => {
    try {
        const { name } = req.body || {};
        if (!name) {
            return res.status(400).send('Course name is required');
        }
        const course = await Courses.create({ name });
        res.status(201).json(course);
    } catch (error) {
        console.log(error);
        res.status(500).send('unable to create course.');
    }
};

const getCourses = async (req, res) => {
    try {
        const courses = await Courses.findAll({ include: Students });
        res.status(200).json(courses);
    } catch (error) {
        console.log(error);
        res.status(500).send('unable to fetch courses.');
    }
};

const addStudentsToCourses = async (req, res) => {
    try {
        const { studentId, courseIds } = req.body || {};

        if (!studentId || !courseIds) {
            return res.status(400).send('studentId and courseIds are required');
        }

        const student = await Students.findByPk(studentId);
        if (!student) {
            return res.status(404).send('Student not found');
        }

        const courses = await Courses.findAll({
            where: { id: courseIds }
        });

        await student.addCourses(courses);

        const updatedStudent = await Students.findByPk(studentId, { include: Courses });
        res.status(200).json(updatedStudent);
    } catch (error) {
        console.log(error);
        res.status(500).send('unable to add student to courses.');
    }
};

module.exports = {
    addCourse,
    getCourses,
    addStudentsToCourses
};
