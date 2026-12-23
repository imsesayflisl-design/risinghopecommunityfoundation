"use client";

import { FormEvent, useState } from "react";
import { BRAND } from "@/lib/content";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Unable to send message");

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="px-6 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-brand-orange">
            Get in touch
          </p>
          <h2 className="font-heading text-4xl text-brand-navy lg:text-5xl">Contact us</h2>
          <p className="mt-5 max-w-md leading-relaxed text-brand-navy/70">
            Contact Rising Hope Community Foundation about donations, partnerships, volunteering, or community programmes.
          </p>
          <dl className="mt-8 space-y-5 text-brand-navy">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-orange">Phone</dt>
              <dd className="mt-1">
                <a href={`tel:${BRAND.contact.phone}`} className="hover:text-brand-orange">{BRAND.contact.phone}</a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-orange">Email</dt>
              <dd className="mt-1 break-all">
                <a href={`mailto:${BRAND.contact.email}`} className="hover:text-brand-orange">{BRAND.contact.email}</a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-orange">Address</dt>
              <dd className="mt-1">{BRAND.contact.address}</dd>
            </div>
          </dl>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-5 rounded-[2rem_1rem_1rem_2rem] bg-white p-6 card-soft lg:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-semibold text-brand-navy">
              Name
              <input name="name" required className="rounded-lg border border-brand-navy/15 px-4 py-3 font-normal outline-none focus:border-brand-orange" />
            </label>
            <label className="grid gap-2 text-sm font-semibold text-brand-navy">
              Email
              <input name="email" type="email" required className="rounded-lg border border-brand-navy/15 px-4 py-3 font-normal outline-none focus:border-brand-orange" />
            </label>
          </div>
          <label className="grid gap-2 text-sm font-semibold text-brand-navy">
            Phone
            <input name="phone" type="tel" className="rounded-lg border border-brand-navy/15 px-4 py-3 font-normal outline-none focus:border-brand-orange" />
          </label>
          <label className="grid gap-2 text-sm font-semibold text-brand-navy">
            Message
            <textarea name="message" required rows={6} className="resize-y rounded-lg border border-brand-navy/15 px-4 py-3 font-normal outline-none focus:border-brand-orange" />
          </label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="justify-self-start rounded-tl-lg rounded-tr-[2rem] rounded-br-[2rem] rounded-bl-[2rem] bg-brand-orange px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#b27612] disabled:opacity-60"
          >
            {status === "sending" ? "Sending..." : "Send message"}
          </button>
          {status === "success" && <p role="status" className="text-sm font-semibold text-[#16803a]">Your message has been sent. Thank you.</p>}
          {status === "error" && <p role="alert" className="text-sm font-semibold text-red-700">The message could not be sent. Please try again or call us.</p>}
        </form>
      </div>
    </section>
  );
}
