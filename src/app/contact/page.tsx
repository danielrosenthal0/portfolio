"use client";

import emailjs from "emailjs-com";
import { useState, type ChangeEvent, type FormEvent } from "react";
import AnimatedBackground from "../components/AnimatedBackground";

const EMPTY_FORM = { email: "", subject: "", message: "" };

const LABEL = "block text-sm font-medium text-white/70 transition-colors group-focus-within:text-[var(--tertiary-color)]";
const FIELD =
  "mt-1 block w-full rounded-none border-b border-white/30 bg-transparent py-3 text-lg text-white placeholder:text-white/45 transition-colors hover:border-white/50 focus:border-[var(--tertiary-color)] focus:shadow-[0_1px_0_0_var(--tertiary-color)] focus:outline-none";

export default function Contact() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (status !== "sending") setStatus("idle");
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    emailjs
      .sendForm("service_ji1de1l", "template_u1yzk57", e.currentTarget, "NSwcs1l_iN3ZChMvX")
      .then(() => {
        setFormData(EMPTY_FORM);
        setStatus("sent");
      })
      .catch((error) => {
        setStatus("error");
        console.error("Error sending email: ", error);
      });
  };

  return (
    <div className="page-bg relative isolate min-h-screen text-white">
      <AnimatedBackground />

      <main className="max-w-5xl mx-auto px-6 pt-40 pb-24 md:pt-56">
        <div className="grid gap-x-10 gap-y-12 md:grid-cols-5">
          <div className="md:col-span-2">
            <p className="text-sm uppercase tracking-wide text-[var(--tertiary-color)]/80 mb-2">contact</p>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              get in <span className="text-[var(--tertiary-color)]">touch</span>.
            </h1>
            <p className="mt-6 max-w-sm text-[var(--tertiary-color)]">
              have a question, a project, or just want to say hi? send me a message and i'll get back to you.
            </p>
            <div className="mt-6 flex gap-4 text-white/80">
              <a
                href="https://github.com/danielrosenthal0"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[var(--tertiary-color)] transition"
              >
                github
              </a>
              <a
                href="https://linkedin.com/in/daniel-b-rosenthal"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[var(--tertiary-color)] transition"
              >
                linkedin
              </a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8 md:col-span-3">
            <div className="group">
              <label htmlFor="email" className={LABEL}>your email</label>
              <input
                type="email"
                name="email"
                id="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                required
                className={FIELD}
                placeholder="you@email.com"
              />
            </div>
            <div className="group">
              <label htmlFor="subject" className={LABEL}>subject</label>
              <input
                type="text"
                name="subject"
                id="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className={FIELD}
                placeholder="what's this about?"
              />
            </div>
            <div className="group">
              <label htmlFor="message" className={LABEL}>message</label>
              <textarea
                name="message"
                id="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                className={`${FIELD} resize-y`}
                placeholder="type your message here"
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="cursor-pointer rounded-full bg-[var(--tertiary-color)] px-8 py-3 font-bold text-[#030304] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--tertiary-color)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? "sending..." : "send message"}
              </button>
              <p role="status" className="text-white/85">
                {status === "sent" && "message sent! i'll get back to you soon."}
                {status === "error" && (
                  <span className="text-red-300">that didn't send. please try again, or message me on linkedin.</span>
                )}
              </p>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
