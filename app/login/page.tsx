"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import "@/components/dashboard/dashboard.css";
import "@/app/dash-glass.css";
import PasswordInput from "@/components/dashboard/PasswordInput";
import "./login.css";

type LoginResponse = {
  error?: string;
  otpRequired?: boolean;
  challengeId?: string;
};

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedCallback = searchParams.get("callbackUrl") || "/dashboard";
  const callbackUrl =
    requestedCallback.startsWith("/") && !requestedCallback.startsWith("//")
      ? requestedCallback
      : "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [challengeId, setChallengeId] = useState("");
  const [step, setStep] = useState<"credentials" | "otp">("credentials");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const payload =
        step === "credentials"
          ? { email: email.trim(), password }
          : { challengeId, code: code.trim() };
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await res.json().catch(() => ({}))) as LoginResponse;

      if (step === "credentials" && res.status === 202 && result.challengeId) {
        setChallengeId(result.challengeId);
        setPassword("");
        setStep("otp");
        return;
      }

      if (!res.ok) {
        setError(result.error || "Sign-in failed. Please try again.");
        return;
      }

      router.push(callbackUrl);
      router.refresh();
    } catch {
      setError("Unable to reach the sign-in service. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function backToCredentials() {
    setStep("credentials");
    setChallengeId("");
    setCode("");
    setError("");
  }

  return (
    <main className="staff-login">
      <section className="staff-login__visual" aria-label="UnicomTeam">
        <Image
          src="/team/ceo.png"
          alt=""
          fill
          priority
          sizes="(max-width: 760px) 100vw, 52vw"
          className="staff-login__image"
        />
        <div className="staff-login__visual-shade" />
        <div className="staff-login__visual-content">
          <Link
            href="/"
            className="staff-login__brand"
            aria-label="UnicomTeam home"
          >
            <Image
              src="/images/unicomteam-logo.png"
              alt="UnicomTeam"
              width={342}
              height={100}
              priority
            />
          </Link>
          <div className="staff-login__story">
            <span className="staff-login__eyebrow">STAFF WORKSPACE</span>
            <h1>
              Good work
              <br />
              starts together.
            </h1>
            <p>
              One place for your projects, tasks, and the people building them.
            </p>
          </div>
          <p className="staff-login__visual-footer">
            Thoughtful work. Built as a team.
          </p>
        </div>
      </section>

      <section className="staff-login__panel">
        <div className="staff-login__form-wrap">
          <Link href="/" className="staff-login__mobile-brand">
            <Image
              src="/images/unicomteam-logo.png"
              alt="UnicomTeam"
              width={342}
              height={100}
              priority
            />
          </Link>
          <span className="staff-login__step">
            {step === "credentials" ? "STAFF SIGN IN" : "TWO-STEP VERIFICATION"}
          </span>
          <h2>
            {step === "credentials" ? "Welcome back" : "Check your email"}
          </h2>
          <p className="staff-login__intro">
            {step === "credentials"
              ? "Sign in to continue to your team workspace."
              : `We sent a 6-digit sign-in code to ${email.trim()}.`}
          </p>

          <form onSubmit={handleSubmit} className="staff-login__form">
            {step === "credentials" ? (
              <>
                <label className="staff-login__field">
                  <span>Email address</span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="username"
                    autoCapitalize="none"
                    required
                    className="dash-input"
                    placeholder="you@unicomteam.com"
                  />
                </label>

                <label className="staff-login__field">
                  <span>Password</span>
                  <PasswordInput
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                    className="dash-input"
                    placeholder="Enter your password"
                  />
                </label>
              </>
            ) : (
              <label className="staff-login__field">
                <span>Verification code</span>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  value={code}
                  onChange={(e) =>
                    setCode(e.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  required
                  autoFocus
                  className="dash-input staff-login__code"
                  placeholder="000000"
                  aria-describedby="otp-help"
                />
                <small id="otp-help">
                  The code expires in 10 minutes. Check your spam folder if it
                  doesn’t arrive.
                </small>
              </label>
            )}

            {error && (
              <p className="staff-login__error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || (step === "otp" && code.length !== 6)}
              className="dash-btn dash-btn--primary staff-login__submit"
            >
              {loading
                ? step === "credentials"
                  ? "Sending code…"
                  : "Verifying…"
                : step === "credentials"
                  ? "Continue securely"
                  : "Verify and sign in"}
            </button>
          </form>

          {step === "otp" && (
            <button
              type="button"
              className="staff-login__back"
              onClick={backToCredentials}
              disabled={loading}
            >
              ← Back to sign in
            </button>
          )}

          <p className="staff-login__support">
            Need help signing in?{" "}
            <a href="mailto:contact@unicomteam.com">Contact the team</a>
          </p>
        </div>
        <footer className="staff-login__footer">
          <span>UnicomTeam staff workspace</span>
          <Link href="/">Back to website</Link>
        </footer>
      </section>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
