import express from "express";
import { registerUser } from "../controllers/userController.js";
import { VerificaUsuario } from "../middlewares/AuthMiddleware.js";

const router = express.Router();

router.post("/register", registerUser)


export default router;