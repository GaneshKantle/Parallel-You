"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import type { BirthMomentInput } from "@/lib/birth-moment";
import { validateBirthMoment, type FieldErrors } from "@/lib/validation";

type BirthMomentFormProps = {
  onSubmit: (input: BirthMomentInput) => void;
};

export function BirthMomentForm({ onSubmit }: BirthMomentFormProps) {
  const [errors, setErrors] = useState<FieldErrors>({});

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const result = validateBirthMoment({
      date: String(form.get("date") ?? ""),
      time: String(form.get("time") ?? ""),
      location: String(form.get("location") ?? ""),
    });
    if (!result.success) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    onSubmit(result.data);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      noValidate
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mt-16 w-full max-w-lg"
    >
      <fieldset className="space-y-10">
        <legend className="sr-only">Your birth moment</legend>

        <p className="text-[11px] tracking-[0.32em] text-faint">
          WHEN WERE YOU BORN?
        </p>

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-8">
          <Field
            id="birth-date"
            label="Date"
            error={errors.date}
          >
            <input
              id="birth-date"
              name="date"
              type="date"
              autoComplete="bday"
              aria-invalid={Boolean(errors.date)}
              aria-describedby={errors.date ? "birth-date-error" : undefined}
              className="editorial-input"
            />
          </Field>
          <Field
            id="birth-time"
            label="Approximate time"
            error={errors.time}
          >
            <input
              id="birth-time"
              name="time"
              type="time"
              aria-invalid={Boolean(errors.time)}
              aria-describedby={errors.time ? "birth-time-error" : undefined}
              className="editorial-input"
            />
          </Field>
        </div>

        <div>
          <p className="mb-6 text-[11px] tracking-[0.32em] text-faint">
            WHERE WERE YOU BORN?
          </p>
          <Field
            id="birth-location"
            label="City, country"
            error={errors.location}
          >
            <input
              id="birth-location"
              name="location"
              type="text"
              inputMode="text"
              autoComplete="off"
              placeholder="Bengaluru, India"
              aria-invalid={Boolean(errors.location)}
              aria-describedby={errors.location ? "birth-location-error" : undefined}
              className="editorial-input placeholder:text-faint"
            />
          </Field>
        </div>
      </fieldset>

      <button
        type="submit"
        className="mt-14 inline-flex items-center gap-3 text-left text-[12px] tracking-[0.34em] text-starlight transition-opacity hover:opacity-80"
      >
        FIND MY PARALLEL
        <span aria-hidden="true" className="block h-px w-12 bg-starlight" />
      </button>
    </motion.form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-3 block text-[11px] tracking-[0.22em] text-muted">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-3 text-sm text-starlight">
          {error}
        </p>
      ) : null}
    </div>
  );
}
