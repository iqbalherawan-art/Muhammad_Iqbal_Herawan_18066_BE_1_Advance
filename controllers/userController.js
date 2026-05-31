import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import { sendMail } from "../utils/sendMail.js";

import {
  createUserServiceWithVerification,
  getUserByEmailService,
  getUserByUsernameService,
  getUserByTokenService,
  verifyUserService,
} from "../services/userService.js";

// REGISTER
export const registerUser = async (req, res) => {
  try {
    const { fullname, username, email, password } =
      req.body;

    if (
      !fullname ||
      !username ||
      !email ||
      !password
    ) {
      return res.status(400).json({
        message: "Semua field wajib diisi",
      });
    }

    // cek email
    const existingEmail =
      await getUserByEmailService(email);

    if (existingEmail) {
      return res.status(409).json({
        message: "Email sudah digunakan",
      });
    }

    // cek username
    const existingUsername =
      await getUserByUsernameService(username);

    if (existingUsername) {
      return res.status(409).json({
        message: "Username sudah digunakan",
      });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    // generate token verifikasi
    const verificationToken = uuidv4();

    const result =
      await createUserServiceWithVerification(
        fullname,
        username,
        email,
        hashedPassword,
        verificationToken
      );

    const verificationLink =
      `http://localhost:5000/api/users/verify-email/${verificationToken}`;

    await sendMail(
      email,
      "Verifikasi Email",
      `
      <h2>Verifikasi Email</h2>
      <p>Klik link berikut untuk verifikasi akun:</p>

      <a href="${verificationLink}">
        Verifikasi Akun
      </a>
      `
    );

    return res.status(201).json({
      message:
        "Registrasi berhasil. Silakan cek email untuk verifikasi.",
      id: result.insertId,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// VERIFY EMAIL
export const verifyEmail = async (
  req,
  res
) => {
  try {
    const { token } = req.params;

    const user =
      await getUserByTokenService(token);

    if (!user) {
      return res.status(400).json({
        message:
          "Invalid Verification Token",
      });
    }

    await verifyUserService(token);

    return res.status(200).json({
      message:
        "Email Verified Successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user =
      await getUserByEmailService(email);

    if (!user) {
      return res.status(401).json({
        message: "Email atau password salah",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        message: "Email atau password salah",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    return res.status(200).json({
      message: "Login berhasil",
      token,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};