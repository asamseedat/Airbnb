const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getUserReservations, create, cancel } = require('../controllers/reservationController');

router.get('/', auth, getUserReservations);
router.post('/', auth, create);
router.delete('/:id', auth, cancel);

module.exports = router;
