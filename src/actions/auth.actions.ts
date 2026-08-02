"use server";

import { redirect } from "next/navigation";

import {
  loginSchema,
  signupSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from "@/schemas/auth.schema";
import {
  signInWithPassword,
  signOut,
  signUpWithProfile,
  resetPasswordForEmail,
  updatePassword,
} from "@/services/auth.service";

export type AuthActionResult =
  | {
      success: true;
      message?: string;
    }
  | {
      success: false;
      message: string;
    };

export async function loginAction(input: unknown): Promise<AuthActionResult> {
  const parsed = loginSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid login details.",
    };
  }

  const { error } = await signInWithPassword(parsed.data);

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  return { success: true };
}

export async function signupAction(input: unknown): Promise<AuthActionResult> {
  const parsed = signupSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid signup details.",
    };
  }

  const { error } = await signUpWithProfile(parsed.data);

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  return {
    success: true,
    message: "Account created successfully.",
  };
}

export async function logoutAction() {
  await signOut();
  redirect("/login");
}

export async function forgotPasswordAction(input: unknown): Promise<AuthActionResult> {
  const parsed = forgotPasswordSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid email.",
    };
  }

  const { error } = await resetPasswordForEmail(parsed.data);

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  return {
    success: true,
    message: "If an account exists, a reset link has been sent.",
  };
}

export async function resetPasswordAction(input: unknown): Promise<AuthActionResult> {
  const parsed = resetPasswordSchema.safeParse(input);

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "Invalid password.",
    };
  }

  const { error } = await updatePassword(parsed.data);

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  return {
    success: true,
    message: "Password updated successfully.",
  };
}
