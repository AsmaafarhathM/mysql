const express = require('express');
const router = express.Router();
const courseController = require('../controller/courseController');

router.post('/', courseController.addCourse);
router.get('/', courseController.getCourses);
router.post('/enroll', courseController.addStudentsToCourses);

module.exports = router;
