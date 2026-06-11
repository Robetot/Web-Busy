"use client";
import { useState } from "react";

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
};

function ContractField({ label, name, type = "text", value, onChange }: FieldProps) {
  const [focused, setFocused] = useState(false);
  const raised = focused || value.length > 0;

  return (
    <div className="relative pt-6">
      <label
        htmlFor={name}
        className={`absolute left-0 font-mono uppercase tracking-widest transition-all duration-300 ${
          raised
            ? "top-0 text-[10px] text-amber"
            : "top-7 text-sm text-bone/40"
        }`}
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`w-full bg-transparent pb-3 pt-1 text-bone outline-none border-b transition-colors duration-300 ${
          focused ? "border-amber" : "border-patina/40"
        }`}
        autoComplete="off"
      />
    </div>
  );
}

export default function Contact() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [territory, setTerritory] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="bg-charcoal py-32 px-6">
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber">06 // Secure Your Territory</p>
        <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight text-bone">
          One operator per territory.
        </h2>
        <p className="mt-4 max-w-xl text-bone/50">
          We don't install competing engines in the same market. Put your name
          on the line below and we'll run a free pipeline audit before anyone
          else in your area does.
        </p>

        {submitted ? (
          <div className="mt-16 border border-amber/40 bg-amber/5 p-10 text-center">
            <p className="font-mono text-xs uppercase tracking-widest text-amber">● Request Logged</p>
            <p className="mt-4 text-bone/70">
              Your territory request is in the queue. We'll reach out within one
              business day with your audit slot.
            </p>
          </div>
        ) : (
          <form
            className="mt-16 flex flex-col gap-10"
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="grid gap-10 md:grid-cols-2">
              <ContractField label="Full Name" name="name" value={name} onChange={setName} />
              <ContractField label="Company" name="company" value={company} onChange={setCompany} />
              <ContractField label="Email" name="email" type="email" value={email} onChange={setEmail} />
              <ContractField label="Service Area / Territory" name="territory" value={territory} onChange={setTerritory} />
            </div>

            <button
              type="submit"
              className="group relative mt-4 w-full overflow-hidden border border-amber px-8 py-5 font-mono text-sm uppercase tracking-widest text-amber md:w-auto md:self-start"
            >
              <span className="absolute inset-0 origin-left scale-x-0 bg-amber transition-all duration-500 ease-out group-hover:scale-x-100" />
              <span className="relative transition-colors duration-500 group-hover:text-charcoal">
                Request the Audit →
              </span>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
