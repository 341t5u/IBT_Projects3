"use client";
import { useState } from "react";
import { signIn } from "@/app/actions";

export default function SignInForm({ nextPath }) {
  const [phone, setPhone] = useState("customer");
  const [password, setPassword] = useState("customer123");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const result = await signIn(phone, password, nextPath);
    if (result?.error) {
      setError(result.error);
      setBusy(false);
    }
  }
  return (
    <form className="stack" onSubmit={submit}>
      <label>
        Username or phone
        <input
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />
      </label>
      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </label>
      {error && <p className="notice">{error}</p>}
      <button disabled={busy}>{busy ? "Signing in..." : "Sign in"}</button>
    </form>
  );
}
