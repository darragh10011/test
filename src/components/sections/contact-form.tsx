"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type FormData = Record<string, string>;

const initialState: FormData = {
  fullName: "",
  company: "",
  role: "",
  email: "",
  website: "",
  volume: "",
  offering: "",
  message: ""
};

function validate(form: FormData) {
  const errors: Partial<FormData> = {};
  if (!form.fullName.trim()) errors.fullName = "Please add your full name.";
  if (!form.company.trim()) errors.company = "Please add your company.";
  if (!form.role.trim()) errors.role = "Please add your role.";
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "Enter a valid work email.";
  if (!/^https?:\/\//.test(form.website)) errors.website = "Include https:// in your company website URL.";
  if (!form.volume.trim()) errors.volume = "Please add estimated monthly volume.";
  if (!form.offering.trim()) errors.offering = "Choose a preferred offering.";
  if (!form.message.trim()) errors.message = "Please include a brief message.";
  return errors;
}

const submitLead = async (payload: FormData) => {
  await new Promise((resolve) => setTimeout(resolve, 700));
  return payload;
};

export function ContactForm() {
  const [form, setForm] = useState<FormData>(initialState);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [state, setState] = useState<"idle" | "loading" | "success">("idle");

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setState("loading");
    await submitLead(form);
    setState("success");
    setForm(initialState);
  };

  if (state === "success") {
    return (
      <div className="rounded-xl border border-olive-200 bg-white p-8 shadow-sm">
        <h2 className="font-serif text-2xl">Thanks — we have your request.</h2>
        <p className="mt-3 text-charcoal/75">A partner specialist will follow up soon to scope fit and next steps.</p>
        <Button variant="outline" className="mt-6 rounded-xl border-olive-500" onClick={() => setState("idle")}>Submit another request</Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-xl border border-olive-200 bg-white p-8 shadow-sm">
      <div className="grid gap-5 md:grid-cols-2">
        {[
          ["fullName", "Full name"],
          ["company", "Company"],
          ["role", "Role"],
          ["email", "Work email"],
          ["website", "Company website"],
          ["volume", "Estimated monthly volume"]
        ].map(([id, label]) => (
          <label key={id} className="space-y-2 text-sm font-medium text-charcoal">
            <span>{label}</span>
            <Input value={form[id]} onChange={(e) => setForm((prev) => ({ ...prev, [id]: e.target.value }))} aria-invalid={Boolean(errors[id])} placeholder={id === "website" ? "https://yourcompany.com" : ""} />
            {errors[id] ? <span className="text-xs text-red-600">{errors[id]}</span> : null}
          </label>
        ))}
      </div>
      <label className="mt-5 block space-y-2 text-sm font-medium text-charcoal">
        <span>Preferred offering</span>
        <select className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm" value={form.offering} onChange={(e) => setForm((prev) => ({ ...prev, offering: e.target.value }))}>
          <option value="">Select one</option>
          <option>Speak Your Story</option>
          <option>Write It Yourself</option>
          <option>Both modes</option>
        </select>
        {errors.offering ? <span className="text-xs text-red-600">{errors.offering}</span> : null}
      </label>
      <label className="mt-5 block space-y-2 text-sm font-medium text-charcoal">
        <span>Message</span>
        <textarea className="min-h-28 w-full rounded-md border border-input px-3 py-2 text-sm" value={form.message} onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))} />
        {errors.message ? <span className="text-xs text-red-600">{errors.message}</span> : null}
      </label>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={state === "loading"} className="rounded-xl bg-olive-700 text-ivory hover:bg-olive-800">{state === "loading" ? "Submitting..." : "Book a Partner Demo"}</Button>
        <Button type="button" variant="outline" className="rounded-xl border-olive-500">Schedule later</Button>
      </div>
    </form>
  );
}
