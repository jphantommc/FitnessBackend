import { createUser, getUserByEmailAndPassword } from '#db/queries/users';
import requireBody from '#middleware/requireBody';
import jwt from 'jsonwebtoken';

// register a new user
export const register = async (req, res) => {
    const { firstName, lastName, email, password, role } = req.body;

    try {
        const newUser = await createUser(firstName, lastName, email, password, role);
        const token = jwt.sign({ userid: newUser.id }, process.env.JWT_SECRET, { expiresIn: '24h' });
        
        res.status(201).json({ 
            message: 'User registration successful', 
            userId: newUser.id,
            token,
            user: newUser
        });
    } catch (error) {
        if (error.code === '23505') { // PostgreSQL unique violation
            return res.status(400).json({ message: 'Email already exists' });
        }
        res.status(500).json({ message: 'Error registering user', error: error.message });
    }
};

// login a user
export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await getUserByEmailAndPassword(email, password);
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

        const token = jwt.sign({ userid: user.id }, process.env.JWT_SECRET, { expiresIn: '24h' });
        res.status(200).json({ 
            message: 'Login successful', 
            token,
            user
        });
    } catch (error) {
        res.status(500).json({ message: 'Error logging in', error: error.message });
    }
};

// logout a user
export const logout = async (req, res) => {
    try {
        res.status(200).json({ message: 'Logout successful' });
    } catch (error) {
        res.status(500).json({ message: 'Error logging out', error: error.message });
    }
};
