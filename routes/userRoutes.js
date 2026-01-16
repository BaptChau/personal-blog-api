const controller = require('../controller/userController');

const express = require('express');
const router = express.Router();

router.get('/register', (req, res) => {
    controller.getToken(req, res);
});

router.post('/login', (req, res) => {
    controller.loginUser(req, res);
});

module.exports = router;
