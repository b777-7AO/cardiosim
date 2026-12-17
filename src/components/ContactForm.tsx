"use client";

import { useState } from "react";
import { contact } from "@/config/site";

/**
 * Contact form. The site is a static export with no server, so sending opens
 * the visitor's own mail program with the message filled in, addressed to the
 * support address in the site config. Until that address is set, the form
 * says so and cannot be sent.
 */
export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const ready = !!contact.supportEmail;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.supportEmail) return;
    const subject = `Anfrage zu CardioSim von ${name}`;
    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:${contact.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const field =
    "mt-2 w-full rounded-[0.625rem] border border-line-strong bg-surface px-3.5 py-3 text-[0.9375rem] text-ink outline-none transition-colors focus:border-accent";

  return (
    <form onSubmit={submit} className="mt-12 max-w-[34rem]">
      <label className="block text-[0.9375rem] font-medium">
        Name
        <input className={field} type="text" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label className="mt-5 block text-[0.9375rem] font-medium">
        E-Mail-Adresse
        <input className={field} type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label className="mt-5 block text-[0.9375rem] font-medium">
        Ihre Nachricht
        <textarea className={`${field} min-h-40 resize-y`} required value={message} onChange={(e) => setMessage(e.target.value)} />
      </label>
      <button type="submit" className="btn btn-red mt-7" disabled={!ready}>
        Nachricht senden
      </button>
      <p className="mt-4 text-[0.8125rem] leading-relaxed text-mute">
        {ready
          ? "Beim Senden öffnet sich Ihr E-Mail-Programm mit der fertigen Nachricht."
          : "Das Formular wird freigeschaltet, sobald die Kontaktadresse von CardioSim hinterlegt ist."}
      </p>
    </form>
  );
}
