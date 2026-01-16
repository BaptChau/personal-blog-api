const express = require('express');
const mainController = require('../controller/mainController');
const router = express.Router();

router.get('/', (req, res) => {
  mainController.index(req, res);
});

module.exports = router;