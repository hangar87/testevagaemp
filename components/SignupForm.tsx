"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Icon } from "./Icon";

type Field = "name" | "email";
type Values = Record<Field, string>;
type Errors = Record<Field, string>;

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

const EMAIL_PATTERN = /^[^\s@]+@([^\s@.]+\.)+[^\s@.]{2,}$/;
const MAX_LENGTH: Record<Field, number> = { name: 100, email: 254 };

function validate(field: Field, raw: string): string {
  const value = raw.trim();
  if (field === "name") {
    return value === "" ? "Please enter your name." : "";
  }
  if (value === "") return "Please enter your email address.";
  if (!EMAIL_PATTERN.test(value)) return "Please enter a valid email address, like you@yourstore.com.";
  return "";
}

export function SignupForm() {
  const [values, setValues] = useState<Values>({ name: "", email: "" });
  const [errors, setErrors] = useState<Errors>({ name: "", email: "" });
  const [attempted, setAttempted] = useState(false);
  const [lead, setLead] = useState<Values | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const successTitleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (lead) successTitleRef.current?.focus();
  }, [lead]);

  const setFieldError = (field: Field, value: string) =>
    setErrors((prev) => ({ ...prev, [field]: validate(field, value) }));

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    const field = event.target.name as Field;
    const value = event.target.value;
    setValues((prev) => ({ ...prev, [field]: value }));
    // After the first submit attempt, errors update while the visitor types.
    if (attempted) setFieldError(field, value);
  };

  const onBlur = (field: Field) => {
    if (attempted || values[field].trim() !== "") setFieldError(field, values[field]);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (lead) return;
    setAttempted(true);

    const next: Errors = { name: validate("name", values.name), email: validate("email", values.email) };
    setErrors(next);

    if (next.name) return nameRef.current?.focus();
    if (next.email) return emailRef.current?.focus();

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({event: "generate_lead", plan: "starter"});

    setLead({ name: values.name.trim(), email: values.email.trim() });
  };

  const firstName = lead ? lead.name.split(/\s+/)[0] : "";

  return (
    <div className="signup-card" id="signup">
      <form className="signup-form" id="signup-form" noValidate onSubmit={onSubmit} hidden={lead !== null}>
        <h3>Create your account</h3>
        <p className="signup-intro">Start on the Starter plan. We&apos;ll email you the install link for your store.</p>

        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            ref={nameRef}
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            maxLength={MAX_LENGTH.name}
            value={values.name}
            onChange={onChange}
            onBlur={() => onBlur("name")}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby="name-error"
          />
          <p className="field-error" id="name-error" hidden={!errors.name}>
            {errors.name}
          </p>
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            ref={emailRef}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={MAX_LENGTH.email}
            value={values.email}
            onChange={onChange}
            onBlur={() => onBlur("email")}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby="email-error"
          />
          <p className="field-error" id="email-error" hidden={!errors.email}>
            {errors.email}
          </p>
        </div>

        <button className="btn btn-primary btn-block" type="submit">
          Get started
        </button>
        <p className="form-foot">No spam. Just your install link and account emails.</p>
      </form>

      <div className={lead ? "signup-success is-in" : "signup-success"} id="signup-success" role="status" hidden={!lead}>
        <Icon name="check-circle" className="success-icon" />
        <h3 tabIndex={-1} id="success-title" ref={successTitleRef}>
          {lead ? `You're in, ${firstName}!` : "You're in!"}
        </h3>
        <p id="success-text">
          {lead
            ? `We sent your install link to ${lead.email}. Your store can be selling in 30 languages by Friday.`
            : "Check your inbox for your install link."}
        </p>
      </div>
    </div>
  );
}
