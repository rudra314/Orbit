"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { OrbitMark } from "@/components/OrbitMark";

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}

function LoginForm() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    searchParams.get("error") ? "error" : "idle",
  );
  const [message, setMessage] = useState(
    searchParams.get("error")
      ? "That sign-in link was invalid or expired. Try again."
      : "",
  );
  // Seconds remaining before a resend is allowed.
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const id = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(id);
  }, [cooldown]);

  // Sends the magic link. Returns true on success so callers can start the
  // resend cooldown.
  async function sendMagicLink() {
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${location.origin}/auth/callback` },
    });
    if (error) {
      setStatus("error");
      setMessage(error.message);
      return false;
    }
    return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("sending");
    setMessage("");
    if (await sendMagicLink()) {
      setStatus("sent");
      setCooldown(30);
    }
  }

  async function handleResend() {
    if (cooldown > 0) return;
    if (await sendMagicLink()) setCooldown(30);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-primary">
            <OrbitMark className="h-8 w-8" />
            <span className="text-2xl font-semibold tracking-tight text-foreground">
              Orbit
            </span>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            AI-native delivery management for Innominds project teams
          </p>
        </div>

        {status === "sent" ? (
          <div className="rounded-lg border border-border bg-card p-6">
            <h1 className="text-lg font-semibold text-card-foreground">
              Check your email
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              We sent a magic link to <strong>{email}</strong>. Click it to sign
              in.
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Check your spam folder if you don&apos;t see it within a minute.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
              <button
                onClick={handleResend}
                disabled={cooldown > 0}
                className="font-medium text-primary hover:underline disabled:text-muted-foreground disabled:no-underline"
              >
                {cooldown > 0 ? `Resend in ${cooldown}s` : "Didn't get it? Resend"}
              </button>
              <button
                onClick={() => setStatus("idle")}
                className="text-muted-foreground hover:text-foreground"
              >
                Use a different email
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-lg border border-border bg-card p-6"
          >
            <h1 className="text-lg font-semibold text-card-foreground">
              Sign in to Orbit
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Enter your work email and we&apos;ll send you a magic link.
            </p>

            <label
              htmlFor="email"
              className="mt-5 block text-sm font-medium text-card-foreground"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@innominds.com"
              className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
            />

            {status === "error" && (
              <p className="mt-3 text-sm text-danger">{message}</p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-5 w-full rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Send magic link"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
