const express = require('express');
const router = express.Router();
const userController = require('../controller/userController');

router.post('/', userController.addUser);
router.get('/', userController.getUsers);
router.get('/:id/bookings', userController.getUserBookings);

module.exports = router;
