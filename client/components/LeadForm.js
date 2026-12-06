"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useLang } from "./LanguageProvider";
import Reveal from "./Reveal";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const empty = {
  name: "",
  email: "",
  phone: "",
  propertyType: "",
  city: "",
  units: "",
  message: "",
  consent: false,
  website: "", // honeypot: real people never fill this
};

const inputClass =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-ink/40 outline-none transition focus:border-brick focus:ring-2 focus:ring-brick/30";

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold">{label}</span>
      {children}
      {error && (
        <span role="alert" className="mt-1 block text-sm text-brickdark">
          {error}
        </span>
      )}
    </label>
  );
}

export default function LeadForm() {
  const { dict: t, lang } = useLang();
  const f = t.form;
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  // wake up the free-tier server early so the first submit is fast
  useEffect(() => {
    fetch(`${API}/api/health`).catch(() => {});
  }, []);

  const set = (key) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 2) e.name = true;
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = true;
    if (form.phone.replace(/\D/g, "").length < 6) e.phone = true;
    if (!form.propertyType) e.propertyType = true;
    if (form.city.trim().length < 2) e.city = true;
    if (!form.consent) e.consent = true;
    return e;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("sending");
    try {
      const res = await fetch(`${API}/api/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          units: form.units ? Number(form.units) : undefined,
          language: lang,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setForm(empty);
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="bg-ink px-5 py-20 text-cream sm:px-8 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.18em] text-brick">
            {f.eyebrow}
          </p>
          <h2 className="font-display text-4xl leading-[1.08] sm:text-5xl">{f.title}</h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/75">{f.sub}</p>
          <ul className="mt-8 space-y-4">
            {f.points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-lg">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brick">
                  <Check size={16} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={150}>
          <div className="rounded-3xl bg-cream p-6 text-ink shadow-2xl sm:p-10">
            {status === "success" ? (
              <div className="flex flex-col items-center py-10 text-center">
                <svg width="84" height="84" viewBox="0 0 84 84" fill="none" aria-hidden="true">
                  <circle cx="42" cy="42" r="40" fill="#C4562F" />
                  <path
                    className="check-draw"
                    pathLength="1"
                    d="M26 43 L38 55 L59 31"
                    stroke="#F6F1E7"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <h3 className="mt-6 font-display text-3xl">{f.success.title}</h3>
                <p className="mt-3 max-w-sm text-ink/70">{f.success.text}</p>
                <button
                  type="button"
                  className="btn-ghost mt-8"
                  onClick={() => setStatus("idle")}
                >
                  {f.success.again}
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="relative space-y-5">
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={set("website")}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute left-[-9999px] h-0 w-0 opacity-0"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={f.labels.name} error={errors.name && f.errors.name}>
                    <input
                      className={inputClass}
                      value={form.name}
                      onChange={set("name")}
                      placeholder={f.placeholders.name}
                      autoComplete="name"
                    />
                  </Field>
                  <Field label={f.labels.email} error={errors.email && f.errors.email}>
                    <input
                      type="email"
                      className={inputClass}
                      value={form.email}
                      onChange={set("email")}
                      placeholder={f.placeholders.email}
                      autoComplete="email"
                    />
                  </Field>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={f.labels.phone} error={errors.phone && f.errors.phone}>
                    <input
                      type="tel"
                      className={inputClass}
                      value={form.phone}
                      onChange={set("phone")}
                      placeholder={f.placeholders.phone}
                      autoComplete="tel"
                    />
                  </Field>
                  <Field
                    label={f.labels.propertyType}
                    error={errors.propertyType && f.errors.propertyType}
                  >
                    <select
                      className={inputClass}
                      value={form.propertyType}
                      onChange={set("propertyType")}
                    >
                      <option value="">{f.types.select}</option>
                      <option value="apartment">{f.types.apartment}</option>
                      <option value="house">{f.types.house}</option>
                      <option value="building">{f.types.building}</option>
                      <option value="commercial">{f.types.commercial}</option>
                      <option value="portfolio">{f.types.portfolio}</option>
                      <option value="other">{f.types.other}</option>
                    </select>
                  </Field>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={f.labels.city} error={errors.city && f.errors.city}>
                    <input
                      className={inputClass}
                      value={form.city}
                      onChange={set("city")}
                      placeholder={f.placeholders.city}
                    />
                  </Field>
                  <Field label={f.labels.units}>
                    <input
                      type="number"
                      min="1"
                      className={inputClass}
                      value={form.units}
                      onChange={set("units")}
                      placeholder={f.placeholders.units}
                    />
                  </Field>
                </div>

                <Field label={f.labels.message}>
                  <textarea
                    rows={3}
                    maxLength={1000}
                    className={inputClass}
                    value={form.message}
                    onChange={set("message")}
                    placeholder={f.placeholders.message}
                  />
                </Field>

                <div>
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={set("consent")}
                      className="mt-1 h-5 w-5 shrink-0 accent-[#C4562F]"
                    />
                    <span className="text-sm leading-relaxed text-ink/80">
                      {f.labels.consent}
                    </span>
                  </label>
                  {errors.consent && (
                    <span role="alert" className="mt-1 block text-sm text-brickdark">
                      {f.errors.consent}
                    </span>
                  )}
                </div>

                {status === "error" && (
                  <p role="alert" className="rounded-xl bg-brick/10 px-4 py-3 text-sm text-brickdark">
                    {f.error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 size={18} className="animate-spin" /> {f.sending}
                    </>
                  ) : (
                    <>
                      {f.submit} <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}