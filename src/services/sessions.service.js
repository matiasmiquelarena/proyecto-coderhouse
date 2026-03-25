import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import UserRepository from "../repositories/user.repository.js";

const userRepository = new UserRepository();

class SessionsService {
  // =========================
  // LOGIN
  // =========================
  login = async ({ email, password }) => {
    const user = await userRepository.getUserByEmail(email);

    if (!user) {
      throw new Error("Usuario no encontrado");
    }

    const isValidPassword = bcrypt.compareSync(password, user.password);

    if (!isValidPassword) {
      throw new Error("Contraseña incorrecta");
    }

    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    return {
      message: "Login exitoso",
      token
    };
  };

  // =========================
  // ENVIAR EMAIL DE RESET
  // =========================
  sendResetPasswordEmail = async (email) => {
    const user = await userRepository.getUserByEmail(email);
    if (!user) {
      throw new Error("Usuario no encontrado");
    }

    // Crear token de recuperación (expira en 15 min)
    const resetToken = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "15m" }
    );

    // Configuración de nodemailer
    const transporter = nodemailer.createTransport({
      service: "gmail", // podes usar otro
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    const resetLink = `http://localhost:3000/reset-password?token=${resetToken}`;

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: "Recuperación de contraseña",
      html: `<p>Hola ${user.first_name},</p>
             <p>Haz clic en el siguiente enlace para restablecer tu contraseña (válido 15 min):</p>
             <a href="${resetLink}">${resetLink}</a>`
    };

    await transporter.sendMail(mailOptions);

    return { message: "Email de recuperación enviado" };
  };

  // =========================
  // RESET PASSWORD
  // =========================
  resetPassword = async (token, newPassword) => {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await userRepository.getUserById(decoded.id);
      if (!user) {
        throw new Error("Usuario no encontrado");
      }

      const hashedPassword = bcrypt.hashSync(newPassword, bcrypt.genSaltSync(10));
      await userRepository.updateUserPassword(user._id, hashedPassword);

      return { message: "Contraseña actualizada correctamente" };
    } catch (error) {
      throw new Error("Token inválido o expirado");
    }
  };
}

export default SessionsService;