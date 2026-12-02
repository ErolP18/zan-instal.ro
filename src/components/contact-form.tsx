"use client";

import { useState } from "react";
import { site } from "@/lib/site";

/*
 * Site-ul nu are backend de trimitere: formularul compune un e-mail către
 * adresa firmei și deschide aplicația de e-mail a vizitatorului (mailto).
 * Înainte, mesajul era doar marcat „trimis” local și se pierdea.
 */
function buildMailto(data: FormData): string {
  const name = String(data.get("name") ?? "").trim();
  const phone = String(data.get("phone") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();
  const subject = `Cerere ofertă de pe site — ${name}`;
  const body = `Nume: ${name}\nTelefon: ${phone}\n\n${message}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="surface space-y-4 p-6 sm:p-8"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = buildMailto(new FormData(e.currentTarget));
        setSent(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-text">Nume</span>
          <input
            required
            name="name"
            className="w-full rounded-xl border border-border bg-bg px-3 py-2.5 outline-none ring-cool/25 focus:ring-2"
            autoComplete="name"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-text">Telefon</span>
          <input
            required
            name="phone"
            type="tel"
            className="w-full rounded-xl border border-border bg-bg px-3 py-2.5 outline-none ring-cool/25 focus:ring-2"
            autoComplete="tel"
          />
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1.5 block font-medium text-text">Mesaj</span>
        <textarea
          required
          name="message"
          rows={4}
          placeholder="Ex.: 2 camere, etaj 2, Timișoara, am aparatele cumpărate..."
          className="w-full resize-y rounded-xl border border-border bg-bg px-3 py-2.5 outline-none ring-cool/25 placeholder:text-text-soft/60 focus:ring-2"
        />
      </label>
      {sent ? (
        <p className="text-sm text-text-soft" role="status">
          Am deschis aplicația de e-mail cu mesajul completat — apasă „Trimite” acolo.
          Dacă nu s-a deschis, scrie-ne la{" "}
          <a href={site.emailHref} className="font-medium text-cool hover:underline">
            {site.email}
          </a>{" "}
          sau pe WhatsApp. Pentru urgențe, sună direct — răspundem mai repede la telefon.
        </p>
      ) : null}
      <button
        type="submit"
        className="rounded-full bg-text px-6 py-3 text-sm font-semibold text-bg-elevated hover:bg-cool"
      >
        Trimite mesajul
      </button>
    </form>
  );
}
