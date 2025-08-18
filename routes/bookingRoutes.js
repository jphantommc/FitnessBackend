import express from "express";
import { 
    bookClass, 
    getBooking, 
    getUserBookings, 
    getClassBookings,
    updateBooking,
    cancelBooking 
} from "#controllers/bookingController";
import requireBody from "#middleware/requireBody";
import requireUser from "#middleware/requireUser"


const router = express.Router();

// Create a new booking
router.post('/', requireUser, requireBody(['userId', 'classId']), bookClass);

// Get booking by ID
router.get('/:id', requireUser, getBooking);

// Get user's bookings
router.get('/user/:userId', requireUser, getUserBookings);

// Get class bookings
router.get('/class/:classId', requireUser, getClassBookings);

// Update booking status
router.put('/:id', requireUser, requireBody(['status']), updateBooking);

// Cancel booking
router.delete('/:id', requireUser, cancelBooking);

export default router;
