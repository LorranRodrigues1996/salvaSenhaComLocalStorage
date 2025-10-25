import express from "express";
import { VerificaUsuario } from "../middlewares/AuthMiddleware.js";
import { login, verify } from "../controllers/authController.js";

const router = express.Router();

router.post("/login", login)
router.get("/verify", VerificaUsuario, verify)

export default router;