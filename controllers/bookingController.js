import { 
    createBooking, 
    getBookingById, 
    getBookingsByUser, 
    getBookingsByClass,
    updateBookingStatus,
    deleteBooking,
    getBookingByUserAndClass
} from '#db/queries/bookings';

// Create a new booking
export const bookClass = async (req, res) => {
    try {
        const { userId, classId, status } = req.body;
        
        // Check if booking already exists
        const existingBooking = await getBookingByUserAndClass(userId, classId);
        if (existingBooking) {
            return res.status(400).json({ message: 'User already booked this class' });
        }
        
        const newBooking = await createBooking(userId, classId, status);
        res.status(201).json({ message: 'Class booked successfully', booking: newBooking });
    } catch (error) {
        res.status(500).json({ message: 'Error booking class', error: error.message });
    }
};

// Get booking by ID
export const getBooking = async (req, res) => {
    try {
        const booking = await getBookingById(req.params.id);
        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }
        res.status(200).json(booking);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching booking', error: error.message });
    }
};

// Get user's bookings
export const getUserBookings = async (req, res) => {
    try {
        const bookings = await getBookingsByUser(req.params.userId);
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching user bookings', error: error.message });
    }
};

// Get class bookings (for instructors/admins)
export const getClassBookings = async (req, res) => {
    try {
        const bookings = await getBookingsByClass(req.params.classId);
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching class bookings', error: error.message });
    }
};

// Update booking status
export const updateBooking = async (req, res) => {
    try {
        const { status } = req.body;
        const updatedBooking = await updateBookingStatus(req.params.id, status);
        
        if (!updatedBooking) {
            return res.status(404).json({ message: 'Booking not found' });
        }
        
        res.status(200).json(updatedBooking);
    } catch (error) {
        res.status(500).json({ message: 'Error updating booking', error: error.message });
    }
};

// Cancel/Delete booking
export const cancelBooking = async (req, res) => {
    try {
        const deletedBooking = await deleteBooking(req.params.id);
        if (!deletedBooking) {
            return res.status(404).json({ message: 'Booking not found' });
        }
        res.status(200).json({ message: 'Booking cancelled successfully', booking: deletedBooking });
    } catch (error) {
        res.status(500).json({ message: 'Error cancelling booking', error: error.message });
    }
};
