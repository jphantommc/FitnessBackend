import { getUserById, updateUser } from '#db/queries/users';

// get user profile details by id
export const getUserProfile = async (req, res) => {
    try {
        const user = await getUserById(req.params.id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.status(200).json(user);
        
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// update user profile details
export const updateUserProfile = async (req, res) => {
    try {
        const user = await updateUser(req.params.id, req.body);
        
        if (!user) {
            return res.status(404).json({ message: 'User not found or no valid fields to update' });
        }
        
        res.status(200).json(user);
    } catch (error) {
        if (error.code === '23505') { // PostgreSQL unique violation
            return res.status(400).json({ message: 'Email already exists' });
        }
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
