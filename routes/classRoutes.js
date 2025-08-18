import express from "express";
import { 
    createNewClass, 
    getClasses, 
    getClass, 
    updateClassDetails, 
    removeClass,
    getInstructorClasses 
} from "#controllers/classController";
import requireBody from "#middleware/requireBody";
import requireUser from "#middleware/requireUser";


const router = express.Router();

// Create a new class
router.post('/', requireUser, requireBody(['name', 'instructorId', 'dateTime', 'duration', 'capacity', 'price']), createNewClass);

// Get all classes
router.get('/', getClasses);

// Get class by ID
router.get('/:id', getClass);

// Update class
router.put('/:id', requireUser, updateClassDetails);

// Delete class
router.delete('/:id', requireUser, removeClass);

// Get classes by instructor
router.get('/instructor/:instructorId', getInstructorClasses);

export default router;
