"use server";

import { redirect } from "next/navigation";

import { loginSchema, signupSchema } from "@/schemas/auth.schema";
import {
  signInWithPassword,
  signOut,
  signUpWithProfile,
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
