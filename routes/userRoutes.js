import express from "express";
import { getUserProfile, updateUserProfile } from "#controllers/userController";

const router = express.Router();

// get user profile details by id
router.get('/:id', getUserProfile);

// update user profile details
router.put('/:id', updateUserProfile);

export default router;
