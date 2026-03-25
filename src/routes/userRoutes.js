const express = require('express');

const router = express.Router();

const userController = require('../controllers/userController');

router.post('/register', userController.createUser);

router.get('/fetch-users', userController.getAllUsers)

router.put('/update-user', userController.updateUser)

module.exports = router;