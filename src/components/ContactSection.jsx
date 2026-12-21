"use client";

import { useState } from "react";
import { PROFILE } from "@/data/portfolio";
import { Icon } from "@/components/Icons";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus({
        type: "error",
        text: "Could not copy automatically. Please copy the address manually.",
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setStatus({
        type: "error",
        text: "Please complete your name, email address, and message.",
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setStatus({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    if (trimmedMsg.length < 10) {
      setStatus({
        type: "error",
        text: "Please write at least a brief message (10+ characters).",
      });
      return;
    }

    const subject = `Portfolio inquiry from ${trimmedName}`;
    const body = `${trimmedMsg}\n\n— ${trimmedName}\nReply-to: ${trimmedEmail}`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setStatus({
      type: "info",
      text: "Opening your email client with the message pre-filled. No data is stored on this site.",
    });
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono-tech text-xs font-medium tracking-[0.16em] text-[#00e676]">
              08 // CONTACT
            </p>
            <h2
              id="contact-heading"
              className="font-heading mt-2 text-3xl font-bold tracking-tight text-[#f1f5f2] sm:text-4xl"
            >
              Let&apos;s Connect
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#929d97] sm:text-base">
              Open to conversations about software engineering internships,
              collaborative projects, and web security learning.
            </p>

            <ul className="mt-8 space-y-4">
              <li className="flex items-center justify-between gap-3 rounded-xl border border-[#202b25] bg-[#111915] px-4 py-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm text-[#f1f5f2] transition-colors hover:text-[#00e676]"
                >
                  <Icon name="mail" className="h-4 w-4 shrink-0 text-[#00e676]" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#202b25] bg-[#0d1210] px-2.5 py-1 text-xs text-[#929d97] transition-colors hover:border-[#00e676]/50 hover:text-[#00e676]"
                  aria-label="Copy email address"
                >
                  <Icon
                    name={copied ? "check" : "copy"}
                    className="h-3.5 w-3.5"
                  />
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </li>

              <li className="flex items-center gap-3 rounded-xl border border-[#202b25] bg-[#111915] px-4 py-3 text-sm text-[#f1f5f2]">
                <Icon name="phone" className="h-4 w-4 shrink-0 text-[#00e676]" />
                <a
                  href="tel:+251987124990"
                  className="transition-colors hover:text-[#00e676]"
                >
                  {PROFILE.phone}
                </a>
              </li>

              <li className="flex items-center gap-3 rounded-xl border border-[#202b25] bg-[#111915] px-4 py-3 text-sm text-[#929d97]">
                <Icon name="pin" className="h-4 w-4 shrink-0 text-[#00e676]" />
                <span>{PROFILE.location}</span>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#202b25] bg-[#111915] px-4 py-2 text-sm text-[#f1f5f2] transition-colors hover:border-[#00e676]/50 hover:text-[#00e676]"
              >
                <Icon name="github" className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#202b25] bg-[#111915] px-4 py-2 text-sm text-[#f1f5f2] transition-colors hover:border-[#00e676]/50 hover:text-[#00e676]"
              >
                <Icon name="linkedin" className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="corner-frame rounded-xl border border-[#202b25] bg-[#111915] p-6 sm:p-8"
            >
              <div className="mb-5">
                <h3 className="font-heading text-lg font-semibold text-[#f1f5f2]">
                  Send a Message
                </h3>
                <p className="mt-1 text-xs text-[#929d97]">
                  Validates locally and opens your default email app with the
                  message pre-filled.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-medium text-[#929d97]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    required
                    className="w-full rounded-lg border border-[#202b25] bg-[#080b0a] px-3.5 py-2.5 text-sm text-[#f1f5f2] placeholder-[#929d97]/50 transition-colors focus:border-[#00e676] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-medium text-[#929d97]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-lg border border-[#202b25] bg-[#080b0a] px-3.5 py-2.5 text-sm text-[#f1f5f2] placeholder-[#929d97]/50 transition-colors focus:border-[#00e676] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-[#929d97]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the opportunity or project..."
                  required
                  className="w-full resize-y rounded-lg border border-[#202b25] bg-[#080b0a] px-3.5 py-2.5 text-sm text-[#f1f5f2] placeholder-[#929d97]/50 transition-colors focus:border-[#00e676] focus:outline-none"
                />
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#00e676] px-5 py-2.5 text-sm font-semibold text-[#080b0a] transition-colors hover:bg-[#34f093]"
                >
                  <Icon name="send" className="h-4 w-4" />
                  <span>Compose Email</span>
                </button>

                {status.text && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`text-xs ${
                      status.type === "error"
                        ? "text-amber-400"
                        : "text-[#00bfa5]"
                    }`}
                  >
                    {status.text}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
