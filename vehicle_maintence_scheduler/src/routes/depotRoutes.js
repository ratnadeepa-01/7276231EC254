const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const {
    getDepots,
    getVehicles,
    scheduleMaintenance
} = require('../controllers/depotController');
router.get('/depots', protect, getDepots);
router.get('/vehicles', protect, getVehicles);
router.get('/schedule', protect, scheduleMaintenance);
module.exports = router;