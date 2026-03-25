import { Router } from "express";
import bcrypt from "bcrypt";
import passport from "passport";
import User from "../models/user.model.js";
import { loginUser } from "../controllers/sessions.controller.js";
import { userDTO } from "../dto/user.dto.js";
import SessionsService from "../services/sessions.service.js";

const router = Router();
const sessionsService = new SessionsService();

/* =========================
   REGISTER
========================= */
router.post("/register", async (req, res) => {
  try {
    const { first_name, last_name, email, age, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "El usuario ya existe" });
    }

    const hashedPassword = bcrypt.hashSync(password, bcrypt.genSaltSync(10));

    const newUser = await User.create({
      first_name,
      last_name,
      email,
      age,
      password: hashedPassword
    });

    res.status(201).json({
      message: "Usuario creado correctamente",
      user: {
        _id: newUser._id,
        first_name: newUser.first_name,
        last_name: newUser.last_name,
        email: newUser.email,
        role: newUser.role
      }
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   LOGIN
========================= */
router.post("/login", loginUser);

/* =========================
   CURRENT USER (PROTEGIDO)
========================= */
router.get(
  "/current",
  passport.authenticate("jwt", { session: false }),
  (req, res) => {
    const user = userDTO(req.user);
    res.json({
      message: "Usuario autenticado",
      user
    });
  }
);

/* =========================
   FORGOT PASSWORD → enviar email
========================= */
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    const result = await sessionsService.sendResetPasswordEmail(email);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/* =========================
   RESET PASSWORD → cambiar contraseña
========================= */
router.post("/reset-password", async (req, res) => {
  try {
    const { token, newPassword } = req.body;
    const result = await sessionsService.resetPassword(token, newPassword);
    res.json(result);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

export default router;