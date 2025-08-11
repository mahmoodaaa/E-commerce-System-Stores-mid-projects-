import express from "express";

const router = express.Router();

import { logout, signup, login, refreshToken, getProfile, getAllUsers } from "../controller/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";


router.post("/logout", logout);
router.post("/signup", signup);
router.post("/login", login);    
router.post("/refresh-token", refreshToken);
router.get("/profile", protectRoute, getProfile);
router.get("/get-all", protectRoute, getAllUsers);


export default router;
