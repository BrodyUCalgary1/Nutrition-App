import { supabase } from "@/lib/supabase";
import type { AuthError, Session, User } from "@supabase/supabase-js";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type AuthContextValue = {
  session: Session | null;
  user: User | null;
  isLoading: boolean;
  signUp: (email: string, password: string) => Promise<string | null>;
  signIn: (email: string, password: string) => Promise<string | null>;
  signOut: () => Promise<string | null>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function describeError(error: AuthError, fallback: string): string {
  if (error.status === 429) {
    return "Too many attempts. Please wait a few minutes and try again.";
  }

  return fallback;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // 1. Read the login saved on the phone
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setIsLoading(false);
    });

    // 2. Listen for sign in, sign out and token renewals
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        setSession(newSession);
      },
    );

    // 3. Stop listening if the provider is ever removed
    return () => listener.subscription.unsubscribe();
  }, []);

  /////////////////////////////////////////////////

  async function signUp(email: string, password: string) {
    const { error } = await supabase.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
    });

    if (!error) return null;

    // Telling someone their password is too weak is helpful and safe
    if (error.code === "weak_password") return error.message;

    return describeError(
      error,
      "Couldn't create the account. Please try again.",
    );
  }

  async function signIn(email: string, password: string) {
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });

    if (!error) return null;

    return describeError(
      error,
      "Couldn't sign in. Check your email and password, and that you've confirmed your email.",
    );
  }

  async function signOut() {
    const { error } = await supabase.auth.signOut({ scope: "local" });

    if (!error) return null;

    return describeError(error, "Couldn't sign out. Please try again.");
  }

  return (
    <AuthContext.Provider
      value={{
        session,
        user: session?.user ?? null,
        isLoading,
        signUp,
        signIn,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (context === null) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }

  return context;
}
