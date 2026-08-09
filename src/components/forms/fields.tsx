"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/*
 * Accessible form primitives.
 *
 * Every control is labelled, every error is announced through
 * `aria-describedby`, and invalid controls carry `aria-invalid` so screen
 * readers and the styling agree about what is wrong.
 */

const controlClasses =
  "w-full rounded-2xl border bg-surface px-4 py-3 text-[0.9375rem] text-foreground placeholder:text-muted-foreground/60 transition-colors duration-200 hover:border-leaf/40 focus:border-leaf focus:outline-none disabled:opacity-60";

const invalidClasses =
  "border-destructive/60 hover:border-destructive focus:border-destructive";

type FieldShellProps = {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: (ids: { id: string; describedBy?: string }) => React.ReactNode;
};

function FieldShell({
  name,
  label,
  error,
  hint,
  required,
  className,
  children,
}: FieldShellProps) {
  // Two forms can share a page (the order page has both the order form and the
  // bulk enquiry form), and both have a `name` field — so the DOM id has to be
  // instance-unique or the labels bind to the wrong inputs.
  const uid = React.useId();
  const id = `${name}-${uid}`;
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy =
    [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-medium">
        {label}
        {required ? (
          <span className="ml-1 text-accent" aria-hidden>
            *
          </span>
        ) : (
          <span className="ml-2 text-xs font-normal text-muted-foreground">
            optional
          </span>
        )}
      </label>

      {children({ id, describedBy })}

      {hint ? (
        <p id={hintId} className="text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={errorId} className="text-xs font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type BaseProps = {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  className?: string;
};

export type TextFieldProps = BaseProps &
  Omit<React.ComponentProps<"input">, "name" | "id" | "className">;

export function TextField({
  name,
  label,
  error,
  hint,
  className,
  required,
  ...props
}: TextFieldProps) {
  return (
    <FieldShell
      name={name}
      label={label}
      error={error}
      hint={hint}
      required={required}
      className={className}
    >
      {({ id, describedBy }) => (
        <input
          {...props}
          id={id}
          name={name}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(controlClasses, error && invalidClasses)}
        />
      )}
    </FieldShell>
  );
}

export type TextAreaFieldProps = BaseProps &
  Omit<React.ComponentProps<"textarea">, "name" | "id" | "className">;

export function TextAreaField({
  name,
  label,
  error,
  hint,
  className,
  required,
  rows = 4,
  ...props
}: TextAreaFieldProps) {
  return (
    <FieldShell
      name={name}
      label={label}
      error={error}
      hint={hint}
      required={required}
      className={className}
    >
      {({ id, describedBy }) => (
        <textarea
          {...props}
          id={id}
          name={name}
          rows={rows}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(controlClasses, "resize-y", error && invalidClasses)}
        />
      )}
    </FieldShell>
  );
}

export type SelectFieldProps = BaseProps & {
  options: readonly { value: string; label: string; disabled?: boolean }[];
  placeholder?: string;
} & Omit<React.ComponentProps<"select">, "name" | "id" | "className">;

export function SelectField({
  name,
  label,
  error,
  hint,
  className,
  required,
  options,
  placeholder,
  ...props
}: SelectFieldProps) {
  return (
    <FieldShell
      name={name}
      label={label}
      error={error}
      hint={hint}
      required={required}
      className={className}
    >
      {({ id, describedBy }) => (
        <select
          {...props}
          id={id}
          name={name}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            controlClasses,
            "appearance-none pr-10",
            error && invalidClasses,
          )}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236B655C' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 1rem center",
          }}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
      )}
    </FieldShell>
  );
}

/** Two-column responsive grid for form rows. */
export function FieldGrid({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("grid gap-5 sm:grid-cols-2", className)} {...props} />
  );
}
