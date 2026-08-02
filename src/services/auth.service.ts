import { createClient } from "@/lib/supabase/server";
import type {
  LoginInput,
  SignupInput,
  ForgotPasswordInput,
  ResetPasswordInput,
} from "@/schemas/auth.schema";
import { createProfile } from "@/services/profile.service";

export async function getCurrentUser() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) {
    return null;
  }

  return user;
}

export async function signInWithPassword(input: LoginInput) {
  const supabase = await createClient();

  return supabase.auth.signInWithPassword({
    email: input.email,
    password: input.password,
  });
}

export async function signUpWithProfile(input: SignupInput) {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    options: {
      data: {
        full_name: input.fullName,
        username: input.username,
      },
    },
  });

  if (error) {
    return { user: null, error };
  }

  if (!user) {
    return {
      user: null,
      error: new Error("Signup succeeded, but no user was returned."),
    };
  }

  const { error: profileError } = await createProfile(supabase, user.id, input);

  if (profileError) {
    return { user: null, error: profileError };
  }

  return { user, error: null };
}

export async function signOut() {
  const supabase = await createClient();

  return supabase.auth.signOut();
}

export async function resetPasswordForEmail(input: ForgotPasswordInput) {
  const supabase = await createClient();

  // Assuming NEXT_PUBLIC_SITE_URL or Vercel URL is configured in Supabase.
  // The redirect URL should point to our auth callback.
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL 
    || (process.env.NEXT_PUBLIC_VERCEL_URL ? `https://${process.env.NEXT_PUBLIC_VERCEL_URL}` : "https://ticketing-sys-theta.vercel.app");
  const redirectUrl = new URL("/auth/callback?next=/reset-password", siteUrl);

  console.log("SENDING REDIRECT URL TO SUPABASE:", redirectUrl.toString());

  return supabase.auth.resetPasswordForEmail(input.email, {
    redirectTo: redirectUrl.toString(),
  });
}

export async function updatePassword(input: ResetPasswordInput) {
  const supabase = await createClient();

  return supabase.auth.updateUser({
    password: input.password,
  });
}
