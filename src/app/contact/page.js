"use client";

import { useState } from "react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="flex-1 py-24 px-6 md:px-16">
      <div className="max-w-2xl mx-auto">
        <p className="text-gold text-xs tracking-widest uppercase mb-4 flex items-center gap-2">
          <span className="w-6 h-px bg-gold inline-block" />
          Let's Work Together
        </p>
        <h1 className="font-display text-5xl mb-6">
          Ready to build something great?
        </h1>
        <p className="text-gray mb-12">
          Have a project in mind or just want to talk? Fill out the form
          below and I'll get back to you soon.
        </p>

        {submitted ? (
          <div className="border border-gold rounded-2xl p-10 text-center">
            <h2 className="text-xl text-gold mb-2">Thank you!</h2>
            <p className="text-gray">
              Your message has been received. I'll be in touch shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Full Name"
              required
              className="bg-card border border-border rounded-lg px-4 py-3 focus:border-gold outline-none"
            />
            <input
              type="email"
              placeholder="Email"
              required
              className="bg-card border border-border rounded-lg px-4 py-3 focus:border-gold outline-none"
            />
            <textarea
              placeholder="Tell me about your project..."
              rows="5"
              required
              className="bg-card border border-border rounded-lg px-4 py-3 focus:border-gold outline-none"
            />
            <button
              type="submit"
              className="bg-gold text-background px-8 py-3.5 rounded-full text-sm hover:bg-gold-light transition-all duration-300 mt-2"
            >
              Send Message →
            </button>
          </form>
        )}
      </div>
    </main>
  );
}