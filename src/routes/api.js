const express = require('express');
const router = express.Router();
const addressController = require('../controllers/address.controller');

router.post('/process-address', addressController.processAddress);

module.exports = router;