import { createClient } from "@/lib/supabase/server";
import type { LoginInput, SignupInput } from "@/schemas/auth.schema";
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
