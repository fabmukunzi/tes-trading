"use client";

import { createContext, useContext, useMemo, useState } from "react";

/**
 * Fake portal session, held in React state only.
 * Any email and password signs in. A page refresh signs out.
 */
type Auth = {
  user: { email: string } | null;
  signIn: (email: string) => void;
  signOut: () => void;
};

const AuthContext = createContext<Auth | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Auth["user"]>(null);
  const value = useMemo<Auth>(
    () => ({ user, signIn: (email) => setUser({ email }), signOut: () => setUser(null) }),
    [user],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
