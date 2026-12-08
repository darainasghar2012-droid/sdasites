"use client";

import { useState } from "react";

export default function AdminLogin() {
  const [status, setStatus] = useState("idle");

  async function submit(event) {
    event.preventDefault();
    setStatus("loading");
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: form.get("email"), password: form.get("password") }),
    });
    if (response.ok) {
      window.location.href = "/admin";
    } else {
      setStatus("error");
    }
  }

  return (
    <main className="page admin-shell">
      <div className="admin-login">
        <p className="eyebrow">Private area</p>
        <h1>Project Inbox</h1>
        <form className="contact-form" onSubmit={submit}>
          <div className="field full"><label htmlFor="email">Email</label><input id="email" name="email" type="email" required defaultValue="SDASites@gmail.com" /></div>
          <div className="field full"><label htmlFor="password">Password</label><input id="password" name="password" type="password" required /></div>
          <button className="button button-dark form-submit" type="submit" disabled={status === "loading"}>
            {status === "loading" ? "Signing in…" : "Sign in"} <span>↗</span>
          </button>
          {status === "error" && <p className="form-status" role="alert">The login details were not accepted.</p>}
        </form>
      </div>
    </main>
  );
}
