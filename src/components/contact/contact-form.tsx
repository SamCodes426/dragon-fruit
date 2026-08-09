"use client";

import { FieldGrid, TextAreaField, TextField } from "@/components/forms/fields";
import {
  FormErrorBanner,
  FormSuccess,
  SubmitButton,
} from "@/components/forms/form-status";
import { useEnquiryForm } from "@/hooks/use-enquiry-form";
import { contactSchema } from "@/lib/schemas";

export function ContactForm() {
  const {
    status,
    errors,
    formError,
    delivered,
    handleSubmit,
    reset,
    isSubmitting,
  } = useEnquiryForm({ schema: contactSchema, kind: "contact" });

  if (status === "success") {
    return (
      <FormSuccess
        title="Message received"
        description="Thank you for writing to us. We read everything that comes in and usually reply within a working day."
        delivered={delivered}
        onReset={reset}
        resetLabel="Send another message"
        whatsappTopic="general"
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <FieldGrid>
        <TextField
          name="name"
          label="Your name"
          autoComplete="name"
          placeholder="Full name"
          required
          error={errors.name}
        />
        <TextField
          name="email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          required
          error={errors.email}
        />
      </FieldGrid>

      <FieldGrid>
        <TextField
          name="phone"
          label="Phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="+91 00000 00000"
          error={errors.phone}
        />
        <TextField
          name="subject"
          label="Subject"
          placeholder="What is this about?"
          required
          error={errors.subject}
        />
      </FieldGrid>

      <TextAreaField
        name="message"
        label="Message"
        placeholder="Tell us how we can help."
        rows={5}
        required
        error={errors.message}
      />

      {formError ? <FormErrorBanner message={formError} /> : null}

      <SubmitButton isSubmitting={isSubmitting}>Send message</SubmitButton>
    </form>
  );
}
