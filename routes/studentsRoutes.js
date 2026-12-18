const express = require('express');
const router = express.Router();
const studentController = require('../controller/studentController');

router.post('/', studentController.addEntries);
router.get('/', studentController.getEntries);
router.get('/:id', studentController.getEntry);
router.put('/:id', studentController.updateEntry);
router.delete('/:id', studentController.deleteEntry);

module.exports = router;
