import express from "express";
import { register, login, logout } from "#controllers/authController";
import requireBody from "#middleware/requireBody";

const router = express.Router();

// route for user registration 
router.post('/register', requireBody(['firstName', 'lastName', 'email', 'password']), register);

// route for user login
router.post('/login', requireBody(['email', 'password']), login);

// route for user logout
router.post('/logout', logout);

export default router;
