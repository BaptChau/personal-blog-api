const controller = require('../controller/userController');

const express = require('express');
const router = express.Router();

router.get('/getToken', (req, res) => {
    controller.getToken(req, res);
});

module.exports = router;
