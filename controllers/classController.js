import { 
    createClass, 
    getAllClasses, 
    getClassById, 
    updateClass, 
    deleteClass,
    getClassesByInstructor 
} from '#db/queries/classes';

// Create a new class
export const createNewClass = async (req, res) => {
    try {
        const { name, description, instructorId, dateTime, duration, capacity, price } = req.body;
        
        const newClass = await createClass(name, description, instructorId, dateTime, duration, capacity, price);
        res.status(201).json({ message: 'Class created successfully', class: newClass });
    } catch (error) {
        res.status(500).json({ message: 'Error creating class', error: error.message });
    }
};

// Get all classes
export const getClasses = async (req, res) => {
    try {
        const classes = await getAllClasses();
        res.status(200).json(classes);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching classes', error: error.message });
    }
};

// Get class by ID
export const getClass = async (req, res) => {
    try {
        const classData = await getClassById(req.params.id);
        if (!classData) {
            return res.status(404).json({ message: 'Class not found' });
        }
        res.status(200).json(classData);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching class', error: error.message });
    }
};

// Update class
export const updateClassDetails = async (req, res) => {
    try {
        const updatedClass = await updateClass(req.params.id, req.body);
        if (!updatedClass) {
            return res.status(404).json({ message: 'Class not found or no valid fields to update' });
        }
        res.status(200).json(updatedClass);
    } catch (error) {
        res.status(500).json({ message: 'Error updating class', error: error.message });
    }
};

// Delete class
export const removeClass = async (req, res) => {
    try {
        const deletedClass = await deleteClass(req.params.id);
        if (!deletedClass) {
            return res.status(404).json({ message: 'Class not found' });
        }
        res.status(200).json({ message: 'Class deleted successfully', class: deletedClass });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting class', error: error.message });
    }
};

// Get classes by instructor
export const getInstructorClasses = async (req, res) => {
    try {
        const classes = await getClassesByInstructor(req.params.instructorId);
        res.status(200).json(classes);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching instructor classes', error: error.message });
    }
};
