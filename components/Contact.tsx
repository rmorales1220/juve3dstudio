"use client";

import { FormEvent, useState } from "react";
import Section from "./ui/Section";
import Button from "./ui/Button";
import { site } from "@/lib/site";
import { InstagramIcon, MailIcon, ArrowIcon } from "./icons";

type Status = "idle" | "sending" | "sent";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", type: "Asesoria", message: "" });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    // No backend: build a mailto so the message reaches the studio inbox.
    const subject = encodeURIComponent(`[${form.type}] Contacto de ${form.name || "web"}`);
    const body = encodeURIComponent(
      `Nombre: ${form.name}\nEmail: ${form.email}\nInteres: ${form.type}\n\n${form.message}`
    );
    const link = `mailto:${site.email}?subject=${subject}&body=${body}`;
    window.location.href = link;
    setTimeout(() => setStatus("sent"), 400);
  };

  const field =
    "w-full rounded-sm border border-ink-line bg-ink-soft px-4 py-3 text-sm text-bone placeholder:text-bone-muted transition-colors focus:border-terracotta focus:outline-none";

  return (
    <Section id="contacto" className="border-t border-ink-line">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-4">Contacto</p>
          <h2 className="font-serif text-3xl font-light leading-tight text-bone sm:text-4xl lg:text-5xl">
            Cuentame tu proyecto.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-bone-soft">
            Asesoria, proyecto arquitectonico o colaboracion de marca. Escribeme y te
            respondo con los siguientes pasos.
          </p>

          <div className="mt-10 space-y-4">
            <a
              href={`mailto:${site.email}`}
              className="group flex items-center gap-4 rounded-sm border border-ink-line bg-ink-card p-4 transition-colors hover:border-terracotta/50"
            >
              <MailIcon className="h-5 w-5 text-terracotta-soft" />
              <span className="text-sm text-bone-soft transition-colors group-hover:text-bone">
                {site.email}
              </span>
            </a>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-sm border border-ink-line bg-ink-card p-4 transition-colors hover:border-terracotta/50"
            >
              <InstagramIcon className="h-5 w-5 text-terracotta-soft" />
              <span className="text-sm text-bone-soft transition-colors group-hover:text-bone">
                {site.instagram.handle}
              </span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={onSubmit}
            className="rounded-sm border border-ink-line bg-ink-card p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-xs uppercase tracking-widest text-bone-muted">
                  Nombre
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={field}
                  placeholder="Tu nombre"
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-xs uppercase tracking-widest text-bone-muted">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={field}
                  placeholder="tu@email.com"
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="type" className="mb-2 block text-xs uppercase tracking-widest text-bone-muted">
                Interes
              </label>
              <select
                id="type"
                name="type"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className={field}
              >
                <option>Asesoria</option>
                <option>Proyecto arquitectonico</option>
                <option>Colaboracion de marca</option>
                <option>Otro</option>
              </select>
            </div>

            <div className="mt-5">
              <label htmlFor="message" className="mb-2 block text-xs uppercase tracking-widest text-bone-muted">
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${field} resize-none`}
                placeholder="Cuentame en que estas pensando..."
              />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Button type="submit" variant="solid">
                {status === "sending" ? "Abriendo correo..." : "Enviar mensaje"}
                <ArrowIcon className="h-4 w-4" />
              </Button>
              {status === "sent" && (
                <p className="text-sm text-terracotta-soft" role="status">
                  Se abrio tu cliente de correo. Si no, escribe a {site.email}.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </Section>
  );
}
