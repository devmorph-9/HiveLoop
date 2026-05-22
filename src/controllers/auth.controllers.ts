import type { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";
import bcrypt from "bcrypt";
import crypto from "crypto";
import { emailVerification } from "../utils/mailer.js";

export async function registerUser(req: Request, res: Response) {
  const { name, email, password } = req.body;
  try {
    const user = await prisma.user.findUnique({
      where: { email: email },
    });

    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    const HashedPassword = await bcrypt.hash(password, 10);
    const verificationTokenString = crypto.randomBytes(32).toString("hex");

    await prisma.user.create({
      data: {
        name,
        email,
        password: HashedPassword,
        isVerified: false,
        verificationToken: verificationTokenString,
      },
    });

    await emailVerification(email, verificationTokenString);

    return res
      .status(200)
      .json({ message: "email verification link is shared" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function verifyEmail(req: Request, res: Response) {
  const { token } = req.query;
  try {
    const user = await prisma.user.findFirst({
      where: {
        verificationToken: token as string,
      },
    });

    if (!user) {
      return res.status(404).json({ message: "Invalide or Expire Token" });
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { isVerified: true, verificationToken: "" },
    });
    res.status(200).json({ message: "Email verified, You can Login now" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function loginUser(req: Request, res: Response) {
  const { email, password } = req.body;
  try {
    const user = await prisma.user.findUnique({
      where: { email: email },
    });
    if (!user) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }
    if (!user.isVerified) {
      return res
        .status(403)
        .json({ message: "Please verify your email first " });
    }
    if (!(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid Credentials" });
    }
    return res.status(200).json({ message: "Invalid Credentials" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
