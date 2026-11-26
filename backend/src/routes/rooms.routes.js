const express = require('express');
const router = express.Router();
const { listRooms, getRoomBySlug, checkRoomAvailability } = require('../controllers/rooms.controller');

router.get('/', listRooms);
router.get('/:slug', getRoomBySlug);
router.get('/:id/availability', checkRoomAvailability);

module.exports = router;
