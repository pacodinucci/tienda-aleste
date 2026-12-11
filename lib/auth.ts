import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import nodemailer from "nodemailer";
import db from "@/lib/db";

export const auth = betterAuth({
  appName: "Bodega Al Este",
  baseURL: process.env.BETTER_AUTH_URL,
  database: prismaAdapter(db, { provider: "postgresql", transaction: true }),
  user: { fields: { image: "imageUrl" } },
  emailAndPassword: {
    enabled: true,
    disableSignUp: true,
    minPasswordLength: 12,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: async ({ user, url }) => {
      const admin = await db.user.findUnique({
        where: { id: user.id },
        select: { isAdmin: true },
      });
      if (!admin?.isAdmin) return;

      const { EMAIL_USER, EMAIL_PASS } = process.env;
      if (!EMAIL_USER || !EMAIL_PASS) {
        throw new Error("Configure EMAIL_USER and EMAIL_PASS to send password links.");
      }

      await nodemailer
        .createTransport({
          service: "gmail",
          auth: { user: EMAIL_USER, pass: EMAIL_PASS },
        })
        .sendMail({
          from: EMAIL_USER,
          to: user.email,
          subject: "Elegí tu contraseña de Bodega Al Este",
          text: `Abrí este enlace para elegir tu contraseña: ${url}`,
        });
    },
  },
});
