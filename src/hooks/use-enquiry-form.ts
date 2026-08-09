"use client";

import * as React from "react";
import type { z } from "zod";

import { submitEnquiry, type EnquiryKind } from "@/lib/enquiries";
import { getErrorMessage } from "@/lib/utils";

export type FormStatus = "idle" | "submitting" | "success" | "error";

type UseEnquiryFormOptions<Schema extends z.ZodType> = {
  schema: Schema;
  kind: EnquiryKind;
};

/**
 * Shared behaviour for every enquiry form: validate the native FormData against
 * a Zod schema, surface per-field messages, move focus to the first problem,
 * then hand the parsed payload to the submission layer.
 *
 * Inputs stay uncontrolled — the browser is better at managing its own form
 * state than we are, and it keeps re-renders out of typing.
 */
export function useEnquiryForm<Schema extends z.ZodType>({
  schema,
  kind,
}: UseEnquiryFormOptions<Schema>) {
  const [status, setStatus] = React.useState<FormStatus>("idle");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [formError, setFormError] = React.useState<string | null>(null);
  const [delivered, setDelivered] = React.useState(false);

  const handleSubmit = React.useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const form = event.currentTarget;

      const raw = Object.fromEntries(new FormData(form));
      const parsed = schema.safeParse(raw);

      if (!parsed.success) {
        const fieldErrors: Record<string, string> = {};
        for (const issue of parsed.error.issues) {
          const key = String(issue.path[0] ?? "");
          // Keep the first message per field; later ones are usually noise.
          if (key && !(key in fieldErrors)) fieldErrors[key] = issue.message;
        }

        setErrors(fieldErrors);
        setFormError(null);
        setStatus("idle");

        const firstInvalid = Object.keys(fieldErrors)[0];
        if (firstInvalid) {
          form
            .querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
            ?.focus({ preventScroll: false });
        }
        return;
      }

      setErrors({});
      setFormError(null);
      setStatus("submitting");

      try {
        const result = await submitEnquiry(
          kind,
          parsed.data as Record<string, unknown>,
        );
        setDelivered(result.delivered);
        setStatus("success");
        form.reset();
      } catch (error) {
        setFormError(getErrorMessage(error));
        setStatus("error");
      }
    },
    [kind, schema],
  );

  const reset = React.useCallback(() => {
    setStatus("idle");
    setErrors({});
    setFormError(null);
  }, []);

  return {
    status,
    errors,
    formError,
    delivered,
    handleSubmit,
    reset,
    isSubmitting: status === "submitting",
  };
}
